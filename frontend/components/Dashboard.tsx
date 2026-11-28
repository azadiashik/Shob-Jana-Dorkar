"use client";
import {useEffect,useState} from "react";
type Item={symbol:string;name:string;group:string;value:number;prev:number|null;source:string;status:string;asOf:string};
const catalog:[string,string,string][]=[
 ["SPX","S&P 500","Equity"],["IXIC","NASDAQ Composite","Equity"],["DJI","Dow Jones","Equity"],["FTSE","FTSE 100","Equity"],["N225","Nikkei 225","Equity"],["DAX","DAX","Equity"],
 ["USDBDT","USD/BDT","Currency"],["EURUSD","EUR/USD","Currency"],["GBPUSD","GBP/USD","Currency"],["USDJPY","USD/JPY","Currency"],["USDCNY","USD/CNY","Currency"],
 ["XAU","Gold","Commodity"],["XAG","Silver","Commodity"],["BRENT","Brent Crude","Commodity"],["WTI","WTI Crude","Commodity"],["NG","Natural Gas","Commodity"],
 ["BTC","Bitcoin (USD)","Crypto"],["ETH","Ethereum (USD)","Crypto"],["BNB","BNB (USD)","Crypto"],
 ["US2Y","US 2Y Yield","Fixed income"],["US10Y","US 10Y Yield","Fixed income"],["US30Y","US 30Y Yield","Fixed income"]];
const needs:Record<string,string>={Equity:"Needs Alpha Vantage key",Commodity:"Needs Alpha Vantage key","Fixed income":"Needs FRED key"};
const fmt=(n:number)=>n.toLocaleString("en-US",{maximumFractionDigits:n<10?4:2});
const when=(s:string)=>{ if(!s) return "unknown"; const d=new Date(s.length===10?s+"T00:00:00Z":s); return s.length===10?s:d.toLocaleString("en-GB",{timeZone:"Asia/Dhaka"})+" (BST)"; };
export default function Dashboard(){
 const [items,setItems]=useState<Item[]|null>(null);const [errs,setErrs]=useState<string[]>([]);const [fail,setFail]=useState(false);
 useEffect(()=>{fetch("/api/market").then(r=>r.json()).then(d=>{setItems(d.items);setErrs(d.errors||[]);}).catch(()=>setFail(true));},[]);
 const groups=Array.from(new Set(catalog.map(c=>c[2])));
 return(<div className="space-y-6">
  {fail&&<div className="rounded border border-down/50 bg-card px-4 py-2 text-sm">Could not load market data. Refresh in a minute.</div>}
  {!items&&!fail&&<div className="text-sm text-tx2">Loading market data...</div>}
  {items&&errs.length>0&&<div className="rounded border border-white/10 bg-card px-4 py-2 text-xs text-tx2">{errs.length} data request(s) failed, so those cards show as unavailable.</div>}
  {items&&groups.map(g=>(<section key={g}><h2 className="text-sm text-tx2 mb-2">{g}</h2>
   <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{catalog.filter(c=>c[2]===g).map(([sym,name])=>{
    const i=items.find(x=>x.symbol===sym);
    if(!i) return(<article key={sym} className="bg-card border border-white/10 rounded p-3"><div className="text-sm">{name}</div><div className="text-lg text-tx2 mt-2">Unavailable</div><div className="text-xs text-tx2 mt-1">{needs[g]??"Source request failed"}</div></article>);
    const ch=i.prev==null?null:i.value-i.prev;const pct=ch==null||!i.prev?null:ch/i.prev*100;const up=(ch??0)>=0;const c=ch==null?"#94A3B8":up?"#22C55E":"#EF4444";
    return(<article key={sym} className="bg-card border border-white/10 rounded p-3">
     <div className="flex justify-between text-sm"><span>{name}</span><span className="text-xs px-1.5 rounded bg-bg text-tx2">{i.status==="eod"?"End-of-day":"Delayed"}</span></div>
     <div className="text-2xl num mt-2">{fmt(i.value)}</div>
     <div className="text-sm num" style={{color:c}}>{ch==null?"Change n/a":`${up?"+":""}${fmt(ch)} (${up?"+":""}${pct!.toFixed(2)}%)`}</div>
     <div className="text-xs text-tx2 mt-2">Source: {i.source}. As of: {when(i.asOf)}</div></article>);})}</div></section>))}
 </div>);}
