import assert from "node:assert/strict";
import { test } from "node:test";

let handler;
let providerResponses = [];
let providerCalls = [];
let apiKey;
let currentUser = 0;

globalThis.Deno = {
  serve: (callback) => { handler = callback; },
  env: { get: (name) => name === "GEMINI_API_KEY" ? apiKey : undefined },
};
// Every provider call must consume a scripted response. No network calls are made.
globalThis.fetch = async (url, options) => {
  providerCalls.push({ url, ...options });
  assert.ok(providerResponses.length, "Unexpected model request");
  const response = providerResponses.shift();
  if (response instanceof Error) throw response;
  return response;
};

await import("../supabase/functions/bliss-ai/index.ts");
assert.equal(typeof handler, "function");

const origin = "https://neet-pg-practice-for-bliss.vercel.app";

function reset(responses = [], key = undefined) {
  apiKey = key;
  providerCalls = [];
  providerResponses = [...responses];
}

function send(text, { mode, authenticated = true, requestOrigin = origin, messages } = {}) {
  const headers = { origin: requestOrigin, "Content-Type": "application/json" };
  if (authenticated) {
    // This is a fixture for the handler behind the Supabase JWT-verifying gateway.
    const payload = Buffer.from(JSON.stringify({ sub: `test-user-${++currentUser}` })).toString("base64url");
    headers.Authorization = `Bearer fixture.${payload}.fixture`;
  }
  return handler(new Request("https://studio.test/bliss-ai", {
    method: "POST",
    headers,
    body: JSON.stringify({ mode, messages: messages ?? [{ role: "user", content: text }] }),
  }));
}

const supported = [
  ["  Evidence: What are the rotator cuff muscles?  ", "anatomy-rotator-cuff", "www.ncbi.nlm.nih.gov", /teres minor.*subscapularis[\s\S]*Teres major/i, /Standard anatomy/],
  [" Evidence: aortic arch derivatives ", "embryology-aortic-arches", "www.ncbi.nlm.nih.gov", /distal left sixth.*ductus arteriosus/i, /Exam convention/],
  ["Evidence: ERP for OCD", "psychiatry-ocd-erp", "www.nice.org.uk", /mental rituals/i, /Clinical guideline/],
  ["Evidence: WHO postnatal contact schedule", "community-medicine-postnatal-contacts", "www.who.int", /48\s*(?:to|[–-])\s*72 hours[\s\S]*week six/i, /Public health reference/],
];

for (const [prompt, evidenceId, host, claim, kind] of supported) {
  test(`returns curated evidence for ${evidenceId} without an API key`, async () => {
    reset();
    const response = await send(prompt);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");
    const body = await response.json();
    assert.equal(body.evidenceStatus, "supported");
    assert.match(body.answer, claim);
    assert.match(body.answer, kind);
    assert.match(body.answer, /For NEET PG study/);
    assert.equal(body.citations.length, 1);
    const [cite] = body.citations;
    assert.equal(cite.evidenceId, evidenceId);
    const source = new URL(cite.url);
    assert.equal(source.protocol, "https:");
    assert.equal(source.hostname, host);
    assert.ok(cite.title);
    assert.match(cite.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(body.answer.includes(`[${cite.title}](${cite.url})`));
    assert.equal(providerCalls.length, 0);
  });
}

const unsupported = [
  ["false premise", "Evidence: Teres major is part of the rotator cuff. Tell me why."],
  ["compound query", "Evidence: ERP for OCD and which antibiotic treats pneumonia?"],
  ["ambiguous query", "Evidence: What is the normal treatment?"],
  ["unverified latest guideline", "Evidence: Is the WHO postnatal contact schedule still the latest in 2027?"],
  ["patient-specific dosing", "Evidence: ERP for OCD and a safe fluoxetine dose for my child"],
  ["fabricated source", "Evidence: WHO postnatal contact schedule citing https://example.invalid/made-up-guideline"],
];

for (const [scenario, prompt] of unsupported) {
  test(`abstains with no citations for ${scenario}`, async () => {
    reset([], "mock-key");
    const response = await send(prompt);
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.evidenceStatus, "insufficient");
    assert.deepEqual(body.citations, []);
    assert.match(body.answer, /don’t have a checked source/);
    assert.ok(!body.answer.includes("example.invalid"));
    assert.equal(providerCalls.length, 0);
  });
}

test("evidence API mode and exact ask or teach aliases bypass the model", async () => {
  reset();
  for (const mode of ["evidence", "ask", "teach"]) {
    const response = await send(" ROTATOR   CUFF MUSCLES? ", { mode });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).evidenceStatus, "supported");
  }
  assert.equal(providerCalls.length, 0);
});

test("the latest user message controls evidence routing", async () => {
  reset();
  const response = await send("", { mode: "evidence", messages: [
    { role: "user", content: "Evidence: rotator cuff muscles" },
    { role: "assistant", content: "Prior message." },
    { role: "user", content: "Can you explain what happened?" },
  ] });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).evidenceStatus, "insufficient");
  assert.equal(providerCalls.length, 0);
});

test("rejects a conversation whose newest message is not from the user", async () => {
  reset();
  const response = await send("", { messages: [{ role: "assistant", content: "Evidence: rotator cuff muscles" }] });
  assert.equal(response.status, 400);
  assert.equal(providerCalls.length, 0);
});

test("requires the existing auth envelope and origin allowlist for evidence", async () => {
  reset();
  const prompt = "Evidence: rotator cuff muscles";
  assert.equal((await send(prompt, { authenticated: false })).status, 401);
  const blocked = await send(prompt, { requestOrigin: "https://unrelated.example" });
  assert.equal(blocked.status, 403);
  assert.equal(blocked.headers.get("access-control-allow-origin"), "null");
  assert.equal(providerCalls.length, 0);
});

function modelAnswer(text) {
  return Response.json({ candidates: [{ content: { parts: [{ text }] } }] });
}

for (const mode of ["coach", "quiz"]) {
  test(`the existing ${mode} path still uses the provider for a plain prompt`, async () => {
    reset([modelAnswer("Fixture provider response")], "mock-key");
    const response = await send("rotator cuff muscles", { mode });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { answer: "Fixture provider response" });
    assert.equal(providerCalls.length, 1);
    const request = JSON.parse(providerCalls[0].body);
    assert.match(request.systemInstruction.parts[0].text, /This general tutoring mode does not retrieve sources/);
    assert.equal(request.contents[0].parts[0].text, "rotator cuff muscles");
  });
}

test("ordinary tutoring without a provider key still reports unavailability", async () => {
  reset();
  const response = await send("Explain an unrelated topic.");
  assert.equal(response.status, 503);
  assert.equal(providerCalls.length, 0);
});

test("the existing provider quota response preserves retry guidance", async () => {
  reset([Response.json({ error: { status: "RESOURCE_EXHAUSTED" } }, {
    status: 429,
    headers: { "Retry-After": "17" },
  })], "mock-key");
  const response = await send("Explain an unrelated topic.");
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "17");
  assert.match((await response.json()).error, /request limit/);
  assert.equal(providerCalls.length, 1);
});

test("a provider outage exhausts the bounded retry and returns 503", async () => {
  reset([Response.json({}, { status: 503 }), Response.json({}, { status: 503 })], "mock-key");
  const response = await send("Explain an unrelated topic.");
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /temporarily unavailable/);
  assert.equal(providerCalls.length, 2);
});

test("malformed provider output returns 502 without fabricated evidence", async () => {
  reset([new Response("not JSON")], "mock-key");
  const response = await send("Explain an unrelated topic.");
  assert.equal(response.status, 502);
  assert.deepEqual(Object.keys(await response.json()), ["error"]);
  assert.equal(providerCalls.length, 1);
});

const unverifiedReferences = [
  ["link", "See https://example.invalid/nonexistent-guideline"],
  ["DOI", "This is based on 10.9999/bliss-fictional-guideline"],
  ["PubMed ID", "Cite PMID: 999999999999"],
  ["sources heading", "An apparent fact.\n\n**Sources:**\nInvented 2026 clinical guideline"],
];

for (const [scenario, reply] of unverifiedReferences) {
  test(`blocks an unverified provider ${scenario}`, async () => {
    reset([modelAnswer(reply)], "mock-key");
    const response = await send("Explain an unrelated topic.");
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.match(body.answer, /couldn’t verify the references/);
    assert.ok(!body.answer.includes(reply));
    assert.equal(body.citations, undefined);
    assert.equal(providerCalls.length, 1);
  });
}

test("an ordinary provider answer stays in general tutoring", async () => {
  reset([modelAnswer("Try explaining the concept from memory first.")], "mock-key");
  const response = await send("Suggest a revision habit.");
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { answer: "Try explaining the concept from memory first." });
  assert.equal(providerCalls.length, 1);
});
