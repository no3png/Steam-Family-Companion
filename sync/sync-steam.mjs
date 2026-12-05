// Synchro Steam > Supabase. Garde les jeux « intéressants » (assez d'avis) avec prix, gratuité et avis.
// Mode complet (FULL=1) : parcourt toute la liste Steam. Sinon : met à jour seulement les jeux déjà gardés.
console.log("Synchro v3 : Steam + comparateur IsThereAnyDeal");
const {STEAM_KEY:K,SUPABASE_URL:U,SUPABASE_SERVICE_KEY:S}=process.env;
if(!K||!U||!S)throw new Error("Secrets manquants (STEAM_KEY, SUPABASE_URL, SUPABASE_SERVICE_KEY)");
const FULL=process.env.FULL==="1",LIMIT=Number(process.env.MAX_GAMES||0),MINREV=Number(process.env.MIN_REVIEWS||50);
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),H={apikey:S,"Content-Type":"application/json",...(S.startsWith("sb_")?{}:{Authorization:"Bearer "+S})};
async function jget(url){for(let i=1;i<=5;i++){const r=await fetch(url);if(r.ok)return r.json();if(r.status===429||r.status>=500){await sleep(20000*i);continue}throw new Error(r.status+" "+url.split("?")[0])}throw new Error("échec "+url.split("?")[0])}
async function rest(p){const r=await fetch(U+"/rest/v1/"+p,{headers:H});if(!r.ok)throw new Error("Supabase "+r.status+" "+p.split("?")[0]);return r.json()}
async function ids(q){const out=[];for(let o=0;;o+=1000){const j=await rest(`docs?select=id&${q}&order=id.asc&limit=1000&offset=${o}`);out.push(...j.map(x=>x.id));if(j.length<1000)break}return out}
async function merge(rows){for(let i=0;i<rows.length;i+=1000){const r=await fetch(U+"/rest/v1/rpc/merge_catalog",{method:"POST",headers:H,body:JSON.stringify({rows:rows.slice(i,i+1000)})});if(!r.ok)throw new Error("Supabase "+r.status+" "+await r.text())}}
const known=new Set(await ids("coll=eq.catalog&data->>rv=not.is.null"));
const must=new Set([...await ids("coll=in.(wish,bought)"),...await ids("coll=eq.catalog&data->>tk=not.is.null")]);
const names=new Map();let cand;
if(FULL||!known.size){const apps=[];let last=0;
for(;;){const j=(await jget(`https://api.steampowered.com/IStoreService/GetAppList/v1/?key=${K}&include_games=true&include_dlc=false&include_software=false&include_videos=false&include_hardware=false&max_results=50000&last_appid=${last}`)).response||{};
(j.apps||[]).forEach(a=>{if(a.name){apps.push(a.appid);names.set(a.appid,a.name)}});if(!j.have_more_results)break;last=j.last_appid}
console.log(apps.length,"jeux Steam dans la liste");cand=apps.sort((a,b)=>b-a);
cand=[...new Set([...cand,...[...must].map(Number)])]}
else cand=[...new Set([...known,...must])].map(Number);
if(LIMIT)cand=cand.slice(0,LIMIT);
console.log(FULL||!known.size?"Mode complet":"Mode prix",":",cand.length,"jeux à traiter, seuil d'avis :",MINREV);
const url=b=>`https://api.steampowered.com/IStoreBrowseService/GetItems/v1?key=${K}&input_json=`+encodeURIComponent(JSON.stringify({ids:b.map(appid=>({appid})),context:{language:"french",country_code:"FR",steam_realm:1},data_request:{include_reviews:true}}));
let rows=[],kept=0,done=0;
for(let i=0;i<cand.length;i+=100){const b=cand.slice(i,i+100),j=await jget(url(b)),items=(j.response&&j.response.store_items)||[];
if(i===0&&!items.length){console.log("Réponse inattendue de GetItems :",JSON.stringify(j).slice(0,500));throw new Error("GetItems vide")}
for(const it of items){if(!it||!it.appid)continue;const id=String(it.appid),rs=it.reviews&&it.reviews.summary_filtered||{},rv=Number(rs.review_count||0),nm=it.name||names.get(it.appid);
if(!nm||!(rv>=MINREV||must.has(id)||known.has(id)))continue;
const po=it.best_purchase_option&&it.best_purchase_option.final_price_in_cents;
rows.push({id,data:{n:nm,rv,pc:Number(rs.percent_positive||0),p:it.is_free?0:(po!=null?Number(po):null)}});kept++}
done+=b.length;if(rows.length>=1000||i+100>=cand.length){await merge(rows);rows=[];console.log(done,"/",cand.length,"traités,",kept,"jeux conservés")}
await sleep(700)}
// Meilleur prix d'une clé Steam chez les autres boutiques (IsThereAnyDeal, API v2). Steam lui-même est exclu.
const IK=process.env.ITAD_KEY;
if(IK){try{
const API="https://api.isthereanydeal.com",HK={"Content-Type":"application/json","ITAD-API-Key":IK};
const post=async(path,body)=>{for(let i=1;i<=5;i++){const r=await fetch(API+path,{method:"POST",headers:HK,body:JSON.stringify(body)});
if(r.ok)return r.json();if(r.status===429||r.status>=500){await sleep((Number(r.headers.get("retry-after"))||15*i)*1000);continue}
throw new Error(r.status+" "+path+" "+(await r.text()).slice(0,200))}throw new Error("échec "+path)};
const all=[...known].sort(),N=Number(process.env.ITAD_BATCH||6000),st=all.length?(Math.floor(Date.now()/5400000)*N)%all.length:0;
const rot=all.length?[...all.slice(st,st+N),...(st+N>all.length?all.slice(0,st+N-all.length):[])]:[];
const want=[...new Set([...must,...rot])];let out=[],ids=0,withDeals=0,sample=[];
try{const sh=await (await fetch(API+"/service/shops/v1?country=FR",{headers:HK})).json(),ig=(Array.isArray(sh)?sh:[]).find(x=>/instant\s*gaming/i.test(x.title||""));console.log("Boutiques suivies par IsThereAnyDeal :",Array.isArray(sh)?sh.length:"?","| Instant Gaming :",ig?"oui (id "+ig.id+")":"non")}catch(e){console.log("Liste des boutiques indisponible :",e.message)}
console.log("IsThereAnyDeal :",want.length,"jeux à comparer");
for(let i=0;i<want.length;i+=200){const b=want.slice(i,i+200),m=await post("/lookup/id/shop/61/v1",b.map(x=>"app/"+x)),u=Object.entries(m||{}).filter(([,v])=>v);
if(i===0&&!u.length)console.log("Aucun jeu reconnu sur le premier lot ; réponse :",JSON.stringify(m).slice(0,300));
ids+=u.length;if(!u.length)continue;
const pr=await post("/games/prices/v3?country=FR",u.map(([,v])=>v)),byId=new Map(u.map(([k,v])=>[v,k]));
if(i===0&&!(pr&&pr.length))console.log("Aucun prix renvoyé sur le premier lot ; réponse :",JSON.stringify(pr).slice(0,300));
for(const g of pr||[]){const k=byId.get(g.id);if(!k)continue;let d=null;
for(const x of g.deals||[]){if(!x||!x.price||x.price.currency!=="EUR"||!x.shop||x.shop.id===61||!(x.drm||[]).some(y=>y.id===61))continue;if(!d||x.price.amountInt<d.price.amountInt)d=x}
out.push({id:k.replace("app/",""),data:d?{bp:d.price.amountInt,bs:d.shop.name||null,bu:d.url||null}:{bp:null,bs:null,bu:null}});
if(d){withDeals++;if(sample.length<3)sample.push(k+" : "+d.shop.name+" "+d.price.amountInt)}}
await sleep(400)}
if(out.length)await merge(out);
console.log("IsThereAnyDeal :",ids,"jeux reconnus,",withDeals,"avec une offre hors Steam",sample.length?"; exemples : "+sample.join(" | "):"")
}catch(e){console.log("IsThereAnyDeal ignoré :",e.message)}}else console.log("ITAD_KEY absente : pas de comparaison de prix")
const r=await fetch(U+"/rest/v1/docs?on_conflict=coll,id",{method:"POST",headers:{...H,Prefer:"resolution=merge-duplicates"},body:JSON.stringify([{coll:"meta",id:"catalog",data:{updated:Date.now()}}])});
if(!r.ok)throw new Error("meta "+r.status);console.log("terminé :",kept,"jeux conservés");
