import { NextResponse } from "next/server";
export const revalidate = 300; // cache 5 min so providers are not hit on every visit
type Item = { symbol:string; name:string; group:string; value:number; prev:number|null; source:string; status:string; asOf:string };
const num = (x:unknown) => (typeof x === "number" && isFinite(x) ? x : null);
async function getJson(url:string){ const r = await fetch(url,{ next:{revalidate:300}, headers:{accept:"application/json"} }); if(!r.ok) throw new Error(url+" "+r.status); return r.json(); }
const rateOf = (d:any,q:string) => num(d?.rate) ?? num(d?.rates?.[q]) ?? (Array.isArray(d) ? num(d[0]?.rate) : null);
const dateOf = (d:any):string|null => d?.date ?? (Array.isArray(d) ? d[0]?.date ?? null : null);
const shift = (iso:string,days:number)=>{ const x=new Date(iso+"T00:00:00Z"); x.setUTCDate(x.getUTCDate()-days); return x.toISOString().slice(0,10); };

async function fx(b:string,q:string,name:string):Promise<Item>{
  const base="https://api.frankfurter.dev/v2/rate/"+b+"/"+q;
  const cur=await getJson(base); const value=rateOf(cur,q); const date=dateOf(cur);
  if(value==null||!date) throw new Error("bad shape");
  let prev:number|null=null;
  for(const d of [1,4]){ try{ const p=await getJson(base+"?date="+shift(date,d)); if(dateOf(p)&&dateOf(p)!==date){ prev=rateOf(p,q); break; } }catch{} }
  return { symbol:b+q, name, group:"Currency", value, prev, source:"Frankfurter (reference rates, not a bank or remittance rate)", status:"eod", asOf:date };
}
async function crypto():Promise<Item[]>{
  const d=await getJson("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,binancecoin&vs_currencies=usd&include_24hr_change=true&include_last_updated_at=true");
  const m:[string,string,string][]=[["bitcoin","BTC","Bitcoin"],["ethereum","ETH","Ethereum"],["binancecoin","BNB","BNB"]];
  return m.flatMap(([id,symbol,name])=>{ const v=num(d?.[id]?.usd); if(v==null) return [];
    const ch=num(d[id].usd_24h_change); const t=num(d[id].last_updated_at);
    return [{ symbol, name:name+" (USD)", group:"Crypto", value:v, prev:ch==null?null:v/(1+ch/100), source:"CoinGecko", status:"delayed", asOf:t?new Date(t*1000).toISOString():"" }]; });
}
export async function GET(){
  const pairs:[string,string,string][]=[["USD","BDT","USD/BDT"],["EUR","USD","EUR/USD"],["GBP","USD","GBP/USD"],["USD","JPY","USD/JPY"],["USD","CNY","USD/CNY"]];
  const res=await Promise.allSettled([crypto(),...pairs.map(p=>fx(...p))]);
  const items:Item[]=[]; const errors:string[]=[];
  res.forEach(r=>{ if(r.status==="fulfilled"){ Array.isArray(r.value)?items.push(...r.value):items.push(r.value);} else errors.push(String(r.reason?.message??r.reason)); });
  return NextResponse.json({ items, errors, fetchedAt:new Date().toISOString() });
}
