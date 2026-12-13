"use client";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/lib/data";
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const sections = navItems.map((item) => document.querySelector(item.href)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
      if (visible) setActive(`#${visible.target.id}`);
    }, { rootMargin: "-20% 0px -65% 0px", threshold: [0, .2, .5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#080b12]/80 backdrop-blur-2xl">
    <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
      <a href="#top" className="group inline-flex items-center gap-3" aria-label={`${profile.name} home`}>
        <span className="grid h-9 w-9 place-items-center rounded-xl border border-[#8ca8ff]/30 bg-[#8ca8ff]/10 font-semibold text-[#b7c7ff] transition group-hover:bg-[#8ca8ff]/20">M</span>
        <span className="font-sans text-sm font-semibold tracking-tight text-white">{profile.navName}<span className="text-[#8ca8ff]">.</span></span>
      </a>
      <ul className="hidden items-center gap-1 md:flex">{navItems.map((item) => <li key={item.href}><a href={item.href} aria-current={active===item.href?"location":undefined} className={`rounded-full px-4 py-2 text-xs font-medium transition ${active===item.href?"bg-white/10 text-white":"text-slate-400 hover:bg-white/[.06] hover:text-white"}`}>{item.label}</a></li>)}</ul>
      <a href="#contact" className="hidden rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-[#8ca8ff]/60 hover:bg-[#8ca8ff]/10 md:inline-flex">Let’s talk <span aria-hidden className="ml-2 text-[#8ca8ff]">↗</span></a>
      <button type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open?"Close menu":"Open menu"} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-200 md:hidden"><span className="text-xl leading-none">{open?"×":"☰"}</span></button>
    </nav>
    <div id="mobile-navigation" className={`overflow-hidden border-t border-white/[.06] bg-[#0b101a] transition-[max-height,opacity] duration-300 md:hidden ${open?"max-h-80 opacity-100":"max-h-0 border-transparent opacity-0"}`}>
      <ul className="mx-auto max-w-7xl px-5 py-3 sm:px-8">{navItems.map((item) => <li key={item.href}><a href={item.href} onClick={() => setOpen(false)} className="block border-b border-white/[.06] py-4 text-sm text-slate-300 transition hover:text-white">{item.label}<span className="float-right text-slate-600">↗</span></a></li>)}</ul>
    </div>
  </header>;
}