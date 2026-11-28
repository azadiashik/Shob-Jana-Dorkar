"use client";
import {LineChart,Line,ResponsiveContainer,YAxis} from "recharts";import {instruments,spark} from "@/lib/demo";
export default function Dashboard(){
 const groups=Array.from(new Set(instruments.map(i=>i.group)));
 return(<div className="space-y-6">
  <div className="rounded border border-accent/40 bg-card px-4 py-2 text-sm">DEMO MODE: every number below is a placeholder, not a market price. Live data arrives in Phase 2.</div>
  {groups.map(g=>(<section key={g}><h2 className="text-sm text-tx2 mb-2">{g}</h2>
   <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{instruments.filter(i=>i.group===g).map((i,k)=>{
    const ch=i.value-i.prev,pct=ch/i.prev*100,up=ch>=0,c=up?"#22C55E":"#EF4444";
    return(<article key={i.symbol} className="bg-card border border-white/10 rounded p-3">
     <div className="flex justify-between text-sm"><span>{i.name}</span><span className="text-xs px-1.5 rounded bg-bg text-tx2">{i.status}</span></div>
     <div className="flex items-end justify-between mt-2"><div>
      <div className="text-2xl num">{i.value.toFixed(2)}</div>
      <div className="text-sm num" style={{color:c}}>{up?"+":""}{ch.toFixed(2)} ({up?"+":""}{pct.toFixed(2)}%)</div></div>
      <div className="w-28 h-12"><ResponsiveContainer><LineChart data={spark(k+g.length)}><YAxis hide domain={["dataMin","dataMax"]}/><Line type="monotone" dataKey="v" stroke={c} dot={false} strokeWidth={1.5} isAnimationActive={false}/></LineChart></ResponsiveContainer></div></div>
     <div className="text-xs text-tx2 mt-2">Source: {i.source}. As of: {i.asOf}</div></article>);})}</div></section>))}
  <section className="bg-card border border-white/10 rounded p-4"><h2 className="text-sm text-tx2 mb-1">AI market commentary</h2><p className="text-sm text-tx2">Unavailable until the backend and Claude integration are connected (Phase 4).</p></section>
 </div>);}
