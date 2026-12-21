const {createHmac} = require("node:crypto");
const categories = ["遊戲心得","事件投稿","問題回報","許願池","其他"];
const endings = new Set([...Array.from({length:45},(_,i)=>"END"+String(i+1).padStart(3,"0")),
  "DOR003-C","SOC006-B","CAM003-A","CAM010-B","SPE001-C","FOD001-B1"]);
const uuid = s => typeof s==="string" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(s);
function validLetter(p) {
  return uuid(p.id) && categories.includes(p.category) && endings.has(p.ending) &&
    Number.isInteger(p.semester) && p.semester>=1 && p.semester<=8 &&
    typeof p.version==="string" && /^[a-zA-Z0-9._-]{1,64}$/.test(p.version) &&
    typeof p.message==="string" && p.message.trim() && !p.message.includes("\0") &&
    Array.from(p.message).length<=500 && p.stats && Object.keys(p.stats).length===5 &&
    ["academics","energy","social","stress","money"].every(k=>Number.isFinite(p.stats[k]) &&
      p.stats[k]>=0 && p.stats[k]<=(k==="money"?Number.MAX_SAFE_INTEGER:100));
}
function validFilters(p) {
  return (!("category" in p)||categories.includes(p.category)) &&
    (!("ending" in p)||endings.has(p.ending)) &&
    ["from","to"].every(k=>!(k in p)||(typeof p[k]==="string" && /^\d{4}-\d\d-\d\d$/.test(p[k]) &&
      Number.isFinite(Date.parse(p[k])) && new Date(p[k]).toISOString().startsWith(p[k]))) &&
    (!("before" in p)||(uuid(p.id)&&typeof p.before==="string" && Number.isFinite(Date.parse(p.before))));
}
module.exports = async function feedback(req,res) {
  res.setHeader("Cache-Control","private, no-store");
  const reply=(code,body={})=>res.status(code).json(body);
  const {SUPABASE_URL:url,SUPABASE_SECRET_KEY:secretKey,SUPABASE_PUBLISHABLE_KEY:publishableKey,
    FEEDBACK_ADMIN_IDS:admins,FEEDBACK_RATE_SECRET:salt}=process.env;
  try {
    if(req.method!=="POST") return reply(405);
    if(req.headers["content-type"]?.split(";")[0]!=="application/json") return reply(415);
    if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url||"") ||
       !secretKey?.startsWith("sb_secret_") || !salt || salt.length<32) return reply(503);
    const body=req.body;
    if(!body||typeof body!=="object"||Array.isArray(body)||Buffer.byteLength(JSON.stringify(body))>8192) return reply(400);
    const {op="send",...p}=body;
    const request=(path,headers,data)=>fetch(url+path,{redirect:"error",method:data?"POST":"GET",
      headers:{"Content-Type":"application/json",...headers},body:JSON.stringify(data),signal:AbortSignal.timeout(8000)});
    if(op==="send"){
      if(!validLetter(p)||Object.keys(p).length!==7) return reply(400);
      p.message=p.message.trim();
      // Vercel replaces x-forwarded-for. Never trust a client header on a local server.
      const peer=process.env.VERCEL==="1"?req.headers["x-forwarded-for"]:req.socket.remoteAddress;
      if(!peer) return reply(503);
      const hash=value=>createHmac("sha256",salt).update(value).digest("hex");
      p.bucket=hash("ip:"+peer);
      p.duplicate=hash(p.bucket+":"+p.message.normalize("NFC"));
    }else{
      if(!admins) return reply(403);
      // Never expose a secret accidentally pasted into the public key setting.
      if(!/^sb_publishable_[A-Za-z0-9_-]+$/.test(publishableKey||"")) return reply(503);
      if(op==="config") return reply(200,{url,publishableKey});
      const authorization=req.headers.authorization;
      if(!/^Bearer [A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(authorization||"")) return reply(401);
      const auth=await request("/auth/v1/user",{apikey:publishableKey,authorization});
      if(!auth.ok) return reply(401);
      const user=await auth.json();
      if(!uuid(user.id)||!admins.split(",").map(s=>s.trim()).includes(user.id)) return reply(403);
      if(op==="list"){
        if(!validFilters(p)) return reply(400);
      }else if(!["status","delete"].includes(op)||!uuid(p.id)||
        (op==="status"&&!["未讀","已讀","待處理","已處理"].includes(p.status))) return reply(400);
    }
    // Separate privileged RPC from the caller's Auth session. API keys are not JWTs.
    const result=await request("/rest/v1/rpc/feedback_store",{apikey:secretKey},{op,p});
    if(!result.ok) return reply(503);
    const data=await result.json();
    if(data.code) return reply(data.code);
    if(op==="send") return data.saved===true?reply(201,{saved:true}):reply(503);
    return reply(200,data);
  }catch{ return reply(503); }
};
