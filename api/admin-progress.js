const crypto = require('node:crypto');
const manifest = require('../question-bank/manifest.json');
module.exports = function(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Robots-Tag','noindex, nofollow');
  const secret=process.env.STUDIO_ADMIN_PASSWORD;
  if(!secret || secret.length<24) return res.status(503).send('Owner dashboard is not configured.');
  const expected=Buffer.from('Basic '+Buffer.from('owner:'+secret).toString('base64'));
  const actual=Buffer.from(req.headers.authorization||'');
  if(actual.length!==expected.length || !crypto.timingSafeEqual(actual,expected)){
    res.setHeader('WWW-Authenticate','Basic realm="Studio owner", charset="UTF-8"');
    return res.status(401).send('Authentication required');
  }
  if(req.method!=='GET') return res.status(405).end();
  const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const n=manifest.unique_practice_questions, target=manifest.target_questions;
  const groups = Object.create(null);
  for (const b of manifest.batches) {
    const g = groups[b.subject] ||= {count:0,batches:0};
    g.count += Number(b.question_count)||0; g.batches++;
  }
  const coverage = Object.entries(groups).sort((a,b)=>b[1].count-a[1].count).map(([name,g])=>'<tr><td>'+escape(name)+'</td><td>'+escape(g.count)+'</td><td>'+escape(g.batches)+'</td></tr>').join('');
  const quarantined = (manifest.quarantined_batches||[]).reduce((n,b)=>n+(Number(b.question_count)||0),0);
  const rows=manifest.batches.map(b=>'<tr><td>'+escape(b.subject)+'</td><td>'+escape(b.topic||b.batch_id)+'</td><td>'+escape(b.question_count)+'</td><td>'+escape(b.medical_review_status)+'</td></tr>').join('');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'");
  res.end('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Studio owner dashboard</title><style>body{font:16px system-ui;background:#101923;color:#eef4fb;margin:0;padding:24px}main{max-width:900px;margin:auto}section{background:#1a2938;padding:20px;border-radius:16px;margin:16px 0}h1{font-size:26px}strong{font-size:32px}progress{width:100%;accent-color:#79e0c0}table{width:100%;border-collapse:collapse;font-size:13px}td,th{text-align:left;padding:10px 5px;border-bottom:1px solid #405064}a{color:#9ed4ff}p{line-height:1.5}</style><main><h1>Studio owner dashboard</h1><p>Deployed question-bank snapshot · not live agent telemetry</p><section><strong>'+escape(n)+' / '+escape(target)+'</strong><p>Unique practice questions</p><progress value="'+escape(n)+'" max="'+escape(target)+'"></progress><p>'+escape(manifest.subject_count)+' subjects · '+escape(manifest.approved_remote_questions)+' approved remote questions · '+escape(manifest.draft_candidates)+' draft candidates</p></section><section><h2>BLISS HQ</h2><p>Separate secure office login. Office sessions are not evidence of Studio agent execution.</p><a href="https://bliss-office-production.up.railway.app/bliss-login" target="_blank" rel="noopener noreferrer">Open BLISS HQ</a></section><section><h2>Subject coverage</h2><p>Manifest-listed batch counts only; excludes embedded legacy questions. Missing subjects have no listed batches, not necessarily no practice questions.</p><table><thead><tr><th>Subject</th><th>Items</th><th>Batches</th></tr></thead><tbody>'+coverage+'</tbody></table></section><section><h2>QA and release gates</h2><p>'+escape(quarantined)+' quarantined items excluded. Draft candidates are not qualified medical approval. Approved remote count: '+escape(manifest.approved_remote_questions)+'. Automated test results and live execution telemetry are not connected.</p></section><section><h2>Question batches</h2><table><thead><tr><th>Subject</th><th>Topic</th><th>Count</th><th>Review</th></tr></thead><tbody>'+rows+'</tbody></table></section><section><h2>Development activity</h2><p>10 defined agent roles. Active execution and test results are not connected.</p><a href="https://github.com/j3xxx/neet-pg-practice-for-bliss./commits/main/">GitHub commit history</a> · <a href="https://vercel.com/ponnusexam/neet-pg-practice-for-bliss./deployments">Deployment history</a></section></main></html>');
};
