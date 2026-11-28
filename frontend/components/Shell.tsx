"use client";
import Link from "next/link";import {usePathname} from "next/navigation";import {useState} from "react";import {sections,slug} from "@/lib/demo";
export default function Shell({children}:{children:React.ReactNode}){
 const p=usePathname();const [open,setOpen]=useState(false);
 return(<div className="min-h-screen flex">
  <aside className={`${open?"block":"hidden"} md:block fixed md:static z-20 w-56 shrink-0 h-full min-h-screen bg-bg2 border-r border-white/10 p-3`} aria-label="Primary">
   <div className="px-2 py-3 font-semibold text-lg">FinPulse <span className="text-accent">BD</span></div>
   <nav className="flex flex-col gap-0.5">{sections.map(s=>(<Link key={s} href={slug(s)} onClick={()=>setOpen(false)} className={`px-3 py-2 rounded text-sm ${p===slug(s)?"bg-card text-accent":"text-tx2 hover:text-tx"}`}>{s}</Link>))}</nav>
  </aside>
  <div className="flex-1 min-w-0">
   <header className="h-14 border-b border-white/10 bg-bg2 flex items-center gap-3 px-4">
    <button className="md:hidden text-tx2" onClick={()=>setOpen(!open)} aria-label="Toggle menu">Menu</button>
    <span className="text-xs text-tx2 hidden sm:inline">Global market status: not connected (Phase 2)</span>
    <input aria-label="Search" placeholder="Search instruments, indicators, news" className="flex-1 max-w-md bg-card rounded px-3 py-1.5 text-sm border border-white/10 placeholder:text-tx2"/>
    <span className="text-xs text-tx2 ml-auto hidden md:inline">Asia/Dhaka. Last updated: never (demo)</span>
    <div className="w-8 h-8 rounded-full bg-card border border-white/10" aria-label="Profile placeholder"/>
   </header>
   <main className="p-4 md:p-6">{children}</main>
   <footer className="px-6 py-4 text-xs text-tx2 border-t border-white/10">FinPulse BD provides financial information and educational analysis, not licensed investment advice.</footer>
  </div></div>);}
