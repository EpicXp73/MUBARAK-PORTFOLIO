"use client";
import { useState } from "react";
export default function ProfileVisual(){
  const [failed,setFailed]=useState(false);
  return <div className="relative grid aspect-[1.12/1] place-items-center overflow-hidden rounded-2xl border border-white/[.08] bg-[radial-gradient(circle_at_50%_35%,rgba(140,168,255,.22),transparent_55%),linear-gradient(145deg,#17243a,#0b111c)]">
    {!failed?<img src="/images/profile.jpg" alt="Mubarak profile" className="absolute inset-0 h-full w-full object-cover" onError={()=>setFailed(true)}/>:<div className="relative grid h-40 w-40 place-items-center rounded-[2.5rem] border border-[#a9bbff]/30 bg-[#a9bbff]/[.08] shadow-[0_0_80px_rgba(140,168,255,.13)] sm:h-48 sm:w-48"><span className="text-8xl font-semibold tracking-[-.1em] text-[#c4d0ff] sm:text-9xl">M</span></div>}
    <span className="absolute bottom-4 right-4 rounded-full border border-[#65e6c2]/30 bg-[#0d1a1c]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-[#8af0d3]">Mubarak</span>
  </div>;
}