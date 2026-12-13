import { profile, software } from "@/lib/data";
import Reveal from "./Reveal";

export default function Hero() {
  return <section id="about" className="scroll-mt-24 pb-6 pt-6 sm:pt-10"><div className="grid items-start gap-10 lg:grid-cols-[minmax(0,.86fr)_minmax(0,1.14fr)] lg:gap-12">
    <Reveal className="order-2 lg:order-1"><div className="relative mx-auto max-w-sm lg:mx-0"><div className="relative -rotate-2 bg-white p-3 pb-16 shadow-polaroid transition-transform duration-500 hover:rotate-0 sm:p-4 sm:pb-20"><span className="tape -top-3 left-1/2 -translate-x-1/2"/><div className="grid aspect-square w-full place-items-center bg-paper2"><span className="font-script text-[12rem] leading-none text-ink">M</span></div><p className="absolute bottom-4 left-4 font-hand text-2xl text-ink/70">{profile.name}</p></div><p className="mt-6 font-hand text-2xl leading-snug text-ink/85">{profile.intro}</p></div></Reveal>
    <div className="order-1 lg:order-2"><Reveal><h1 className="font-garamond text-6xl font-medium leading-tight lg:text-[4.6rem]">{profile.name}</h1><p className="mt-3 font-mono text-xs uppercase tracking-[0.22em] text-muted">{profile.role}</p></Reveal><Reveal delay={0.1}><div id="skills" className="mt-8 scroll-mt-24"><h2 className="font-mono text-xl tracking-[0.1em] sm:text-2xl">Tools used in this portfolio</h2><div className="rule mb-4 mt-1.5"/><ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">{software.map((item)=><li key={item} className="rounded-xl bg-white p-4 text-center font-mono text-xs shadow-polaroid">{item}</li>)}</ul></div></Reveal></div>
  </div></section>;
}
