import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";
import { api } from "./_generated/api";

const SENTRY_DSN = "https://ad7814f7320f7b50ff9af0fe7933bdb7@o4512412488892416.ingest.us.sentry.io/4512673820639232";

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Free Tier Radar — live free-tier board</title>
<script src="https://browser.sentry-cdn.com/8.0.0/bundle.min.js" crossorigin="anonymous"></script>
<script>if(window.Sentry&&"${SENTRY_DSN}".startsWith("https://")){Sentry.init({dsn:"${SENTRY_DSN}",tracesSampleRate:0.1});}</script>
<style>body{font-family:system-ui,sans-serif;margin:2rem auto;max-width:760px;padding:0 1rem;background:#0b1020;color:#e8ecf8}h1{font-size:1.6rem}.sub{color:#9aa7c7}.card{background:#141b33;border:1px solid #26325c;border-radius:12px;padding:1rem;margin:.7rem 0}.amt{color:#7ee2a8;font-weight:600}a{color:#8ab4ff}input,button{padding:.5rem;border-radius:8px;border:1px solid #26325c;background:#0f1730;color:#e8ecf8;margin:.2rem}button{background:#2b4acb;cursor:pointer}</style>
</head><body>
<h1>Free Tier Radar</h1>
<p class="sub">A real-time public board of free-tier offers for indie builders. Data lives in Convex and refreshes live; Sentry watches the frontend. Built for Convex Build Break Week 3.</p>
<div id="list">Loading live entries from Convex…</div>
<h2>Add an offer</h2>
<form id="f">
<input name="name" placeholder="Name" required><input name="offer" placeholder="Offer" required>
<input name="amount" placeholder="Amount" required><input name="expires" placeholder="Expires">
<input name="link" placeholder="Link"><button type="submit">Add</button>
</form>
<p class="sub" id="status"></p>
<script>
const API="https://focused-mammoth-515.convex.cloud";
async function call(path,fn,args){const r=await fetch(API+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:fn,args:args||{},format:"json"})});const j=await r.json();if(j.status!=="success")throw new Error(JSON.stringify(j));return j.value;}
function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function refresh(){try{const rows=await call("/api/query","entries:list",{});document.getElementById("list").innerHTML=rows.map(e=>'<div class="card"><b>'+esc(e.name)+'</b> — '+esc(e.offer)+'<br><span class="amt">'+esc(e.amount)+'</span> · expires '+esc(e.expires)+(e.link?' · <a href="'+esc(e.link)+'" target="_blank" rel="noopener">link</a>':"")+"</div>").join("")||"No entries yet.";document.getElementById("status").textContent="Live from Convex · "+rows.length+" entries · "+new Date().toLocaleTimeString();}catch(err){document.getElementById("status").textContent="Convex query failed: "+err.message;if(window.Sentry)Sentry.captureException(err);}}
document.getElementById("f").addEventListener("submit",async ev=>{ev.preventDefault();const d=Object.fromEntries(new FormData(ev.target));try{await call("/api/mutation","entries:add",d);ev.target.reset();refresh();}catch(err){document.getElementById("status").textContent="Add failed: "+err.message;}});
refresh();setInterval(refresh,5000);
</script></body></html>`;

const http = httpRouter();

http.route({
  path: "/",
  method: "GET",
  handler: httpAction(async () => {
    return new Response(html, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }),
});

http.route({
  path: "/health",
  method: "GET",
  handler: httpAction(async (ctx) => {
    const rows = await ctx.runQuery(api.entries.list, {});
    return new Response(JSON.stringify({ ok: true, entries: rows.length }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }),
});

export default http;
