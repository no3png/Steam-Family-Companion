// Met à jour le catalogue Steam (noms + prix en euros) dans Supabase. Garde les valeurs « tk » déjà saisies.
const {STEAM_KEY:K,SUPABASE_URL:U,SUPABASE_SERVICE_KEY:S}=process.env;
if(!K||!U||!S)throw new Error("Secrets manquants (STEAM_KEY, SUPABASE_URL, SUPABASE_SERVICE_KEY)");
const sleep=ms=>new Promise(r=>setTimeout(r,ms)),H={apikey:S,"Content-Type":"application/json",...(S.startsWith("sb_")?{}:{Authorization:"Bearer "+S})};
async function jget(url){for(let i=1;i<=4;i++){const r=await fetch(url);if(r.ok)return r.json();if(r.status===429||r.status>=500){await sleep(30000*i);continue}throw new Error(r.status+" "+url.split("?")[0])}throw new Error("échec "+url.split("?")[0])}
async function merge(rows){for(let i=0;i<rows.length;i+=1000){const r=await fetch(U+"/rest/v1/rpc/merge_catalog",{method:"POST",headers:H,body:JSON.stringify({rows:rows.slice(i,i+1000)})});if(!r.ok)throw new Error("Supabase "+r.status+" "+await r.text())}}
const apps=[];let last=0;
for(;;){const j=(await jget(`https://api.steampowered.com/IStoreService/GetAppList/v1/?key=${K}&include_games=true&include_dlc=false&include_software=false&include_videos=false&include_hardware=false&max_results=50000&last_appid=${last}`)).response||{};
(j.apps||[]).forEach(a=>a.name&&apps.push(a));if(!j.have_more_results)break;last=j.last_appid}
console.log(apps.length,"jeux trouvés");
await merge(apps.map(a=>({id:String(a.appid),data:{n:a.name}})));
const ids=apps.map(a=>a.appid).sort((a,b)=>b-a),max=Math.min(ids.length,Number(process.env.MAX_PRICES||ids.length));let rows=[],done=0;
for(let i=0;i<max;i+=100){const b=ids.slice(i,i+100);
try{const j=await jget(`https://store.steampowered.com/api/appdetails?appids=${b.join(",")}&filters=price_overview&cc=fr`);
for(const id of b){const e=j[id];if(!e||!e.success)continue;const po=e.data&&e.data.price_overview;rows.push({id:String(id),data:{p:po?po.final:null}})}}
catch(e){console.log("lot ignoré :",e.message)}
done+=b.length;if(rows.length>=1000||i+100>=max){await merge(rows);rows=[];console.log(done,"/",max,"prix traités")}
await sleep(1600)}
const IK=process.env.ITAD_KEY;
if(IK){try{
const post=async(url,body)=>{const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});if(!r.ok)throw new Error(r.status+" "+url.split("?")[0]);return r.json()};
const shops=await jget(`https://api.isthereanydeal.com/service/shops/v1?key=${IK}&country=FR`),ig=(shops||[]).find(s=>/instant\s*gaming/i.test(s.title||""));
if(!ig)console.log("Instant Gaming n'est pas couvert par IsThereAnyDeal : pas de prix Instant Gaming");
else{const rest=async p=>(await fetch(U+"/rest/v1/"+p,{headers:H})).json();
const want=[...new Set([...(await rest("docs?select=id&coll=in.(wish,bought)")),...(await rest("docs?select=id&coll=eq.catalog&data->>tk=not.is.null&limit=2000"))].map(x=>x.id))];let out=[];
for(let i=0;i<want.length;i+=100){const b=want.slice(i,i+100),m=await post(`https://api.isthereanydeal.com/lookup/id/shop/61/v1?key=${IK}`,b.map(x=>"app/"+x)),u=Object.entries(m).filter(([,v])=>v);if(!u.length)continue;
const pr=await post(`https://api.isthereanydeal.com/games/prices/v3?key=${IK}&country=FR&shops=${ig.id}&capacity=1`,u.map(([,v])=>v));
for(const g of pr){const k=u.find(([,v])=>v===g.id),d=(g.deals||[])[0];if(k&&d)out.push({id:k[0].replace("app/",""),data:{ig:d.price.amountInt}})}await sleep(500)}
if(out.length)await merge(out);console.log(out.length,"prix Instant Gaming enregistrés sur",want.length,"jeux")}
}catch(e){console.log("Instant Gaming ignoré :",e.message)}}
const r=await fetch(U+"/rest/v1/docs?on_conflict=coll,id",{method:"POST",headers:{...H,Prefer:"resolution=merge-duplicates"},body:JSON.stringify([{coll:"meta",id:"catalog",data:{updated:Date.now()}}])});
if(!r.ok)throw new Error("meta "+r.status);console.log("terminé");
