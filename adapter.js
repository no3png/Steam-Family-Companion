// Relie le site à Supabase : connexion Discord + base de données en temps réel.
(function(){
const C=window.SF_CONFIG||{},sb=C.url&&!/VOTRE/.test(C.url)?supabase.createClient(C.url,C.key):null;
const P=b=>Promise.resolve(b);
const snap=rows=>({docs:rows.map(r=>({id:r.id,data:()=>r.data})),exists:rows.length>0,data:()=>rows[0]&&rows[0].data});
function watch(coll,sel,cb,err){const load=async()=>{try{const{data,error}=await sel();if(error)throw error;cb(snap(data))}catch(e){err&&err(e)}};load();
if(coll!=="catalog")sb.channel("sf-"+coll+"-"+Math.random().toString(36).slice(2)).on("postgres_changes",{event:"*",schema:"public",table:"docs",filter:"coll=eq."+coll},load).subscribe()}
const dref=(coll,id)=>({set:o=>P(sb.from("docs").upsert({coll,id:String(id),data:o})),delete:()=>P(sb.from("docs").delete().eq("coll",coll).eq("id",String(id))),
onSnapshot:(cb,err)=>watch(coll,()=>sb.from("docs").select("id,data").eq("coll",coll).eq("id",String(id)),cb,err)});
const cref=(coll,o={})=>({limit:n=>cref(coll,{...o,n}),orderBy:(f,d)=>cref(coll,{...o,d:d||"asc"}),doc:id=>dref(coll,id),
onSnapshot:(cb,err)=>watch(coll,()=>{let q=sb.from("docs").select("id,data").eq("coll",coll);if(o.d)q=q.order("created_at",{ascending:o.d!=="desc"});if(o.n)q=q.limit(o.n);return q},cb,err)});
async function gate(){const{data:{session}}=await sb.auth.getSession();if(session)return session;
const d=document.createElement("div");d.id="lg";d.innerHTML='<div class="mb"><h3>Steam Family</h3><p class="sub">Connecte-toi avec Discord pour entrer.</p><div class="pick" style="grid-template-columns:1fr"><button style="--c:120,215,205">Se connecter avec Discord</button></div></div>';
document.body.append(d);d.querySelector("button").onclick=()=>sb.auth.signInWithOAuth({provider:"discord",options:{redirectTo:location.origin+location.pathname}});
return new Promise(()=>{})}
const G=sb?gate():null,prof=async(cols)=>{const s=await G;const{data}=await sb.from("profiles").select(cols).eq("user_id",s.user.id).maybeSingle();return data};
window.claude={use:async n=>{if(!sb)return null;await G;
if(n==="db")return{collection:c=>cref(c),doc:p=>{const[a,b]=p.split("/");return dref(a,b)}};
if(n==="user")return{isOwner:async()=>{const d=await prof("admin");return !!(d&&d.admin)}}}};
window.SF={me:async()=>{if(!sb)return null;const d=await prof("member");return d?d.member:null},
claim:async i=>{const s=await G;const{error}=await sb.from("profiles").insert({user_id:s.user.id,member:i});return !error}};
SF.search=async q=>{q=q.trim();const r=await sb.rpc("search_catalog",{q});if(!r.error)return r.data||[];
const{data}=await sb.from("docs").select("id,data").eq("coll","catalog").ilike("data->>n","%"+q.replace(/[%_,()]/g," ")+"%").limit(60);return data||[]};
SF.curated=async()=>{const a=await sb.rpc("top_catalog",{n:60}),b=await sb.from("docs").select("id,data").eq("coll","catalog").not("data->>tk","is",null).limit(300);return[...(a.data||[]),...(b.data||[])]};
SF.byIds=async ids=>{const{data}=await sb.from("docs").select("id,data").eq("coll","catalog").in("id",ids.slice(0,200));return data||[]};
SF.getTheme=async()=>{if(!sb)return null;const d=await prof("theme");return d&&d.theme||null};
SF.setTheme=async id=>{const s=await G;await sb.from("profiles").update({theme:id}).eq("user_id",s.user.id)};
})();
