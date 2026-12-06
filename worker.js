/* Cloudflare Worker (free tier): keeps your Anthropic API key secret.
   1) dash.cloudflare.com > Workers > Create > paste this file
   2) Settings > Variables > add secret ANTHROPIC_API_KEY
   3) Copy the worker URL into chatbot-config.js  (endpoint:"https://xxx.workers.dev")
   Change ALLOW to your real site origin. */
const ALLOW="https://YOUR-SITE.github.io";
export default{async fetch(r,env){
 const h={"Access-Control-Allow-Origin":ALLOW,"Access-Control-Allow-Headers":"content-type","Content-Type":"application/json"};
 if(r.method==="OPTIONS")return new Response(null,{headers:h});
 if(r.method!=="POST")return new Response("{}",{status:405,headers:h});
 const{messages,system}=await r.json();
 const a=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",
  headers:{"x-api-key":env.ANTHROPIC_API_KEY,"anthropic-version":"2023-06-01","content-type":"application/json"},
  body:JSON.stringify({model:"claude-haiku-5-5",max_tokens:700,system:String(system).slice(0,6000),messages:messages.slice(-12)})});
 const d=await a.json();
 return new Response(JSON.stringify({reply:(d.content||[]).map(c=>c.text||"").join("")}),{headers:h})}};
