#!/usr/bin/env node
// Read-only snapshot of registered shards. Never substitutes for full validation.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const read=p=>JSON.parse(fs.readFileSync(p,"utf8"));
const manifest=read(path.join(root,"question-bank/manifest.json"));
const prior=process.argv[2]?read(process.argv[2]):{files:{}};
if(!prior.files||typeof prior.files!=="object"||Array.isArray(prior.files))throw Error("Invalid prior snapshot");
const files=Object.create(null);
for(const entry of manifest.batches){
  if(!/^question-bank\/batches\/[a-z0-9-]+\.json$/.test(entry.path))throw Error("Invalid batch path");
  if(Object.hasOwn(files,entry.path))throw Error("Duplicate manifest path: "+entry.path);
  const bytes=fs.readFileSync(path.join(root,entry.path));
  const batch=JSON.parse(bytes);
  if(!Array.isArray(batch.questions))throw Error("Invalid question list: "+entry.path);
  const sha256=createHash("sha256").update(bytes).digest("hex");
  const metadataHash=createHash("sha256").update(JSON.stringify(entry)).digest("hex");
  files[entry.path]={sha256,metadataHash,questions:batch.questions.length,subject:entry.subject};
}
const changed=Object.keys(files).filter(p=>files[p].sha256!==prior.files[p]?.sha256||files[p].metadataHash!==prior.files[p]?.metadataHash);
const removed=Object.keys(prior.files).filter(p=>!Object.hasOwn(files,p));
console.log(JSON.stringify({version:1,files,changed,removed,unchanged:Object.keys(files).length-changed.length},null,2));
