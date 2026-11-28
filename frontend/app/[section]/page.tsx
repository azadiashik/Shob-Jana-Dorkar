import {sections,slug} from "@/lib/demo";
export default function Section({params}:{params:{section:string}}){
 const name=sections.find(s=>slug(s)==="/"+params.section)??"Not found";
 return(<div className="max-w-xl"><h1 className="text-xl mb-2">{name}</h1>
  <div className="bg-card border border-white/10 rounded p-4 text-sm text-tx2">This module is not built yet. It is scheduled for a later phase, and no data is shown until a real source is connected.</div></div>);}
