import { profile, software } from "@/lib/data";
import Reveal from "./Reveal";
import { ArrowIcon, GithubIcon } from "./Icons";
export default function Hero() {
  return <section id="about" className="relative scroll-mt-28 overflow-hidden pb-16 pt-16 sm:pb-24 sm:pt-24">
    <div aria-hidden className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#607fff]/10 blur-[110px]"/>
    <div className="relative grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
      <div>
        <Reveal><div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#65e6c2]/20 bg-[#65e6c2]/[.06] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.2em] text-[#8af0d3]"><span className="h-1.5 w-1.5 rounded-full bg-[#65e6c2] shadow-[0_0_12px_#65e6c2]"/> Available to connect</div>
          <p className="mb-4 text-sm font-medium tracking-wide text-slate-400">Hello, I’m</p>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-[-.065em] text-white sm:text-7xl lg:text-[5.6rem]">{profile.name}<span className="text-[#8ca8ff]">.</span></h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">{profile.intro}</p>
        </Reveal>
        <Reveal delay={.1}><div className="mt-9 flex flex-wrap gap-3"><a href="#projects" className="inline-flex items-center gap-3 rounded-full bg-[#a9bbff] px-6 py-3.5 text-xs font-bold text-[#080b12] transition hover:-translate-y-1 hover:bg-white">Explore projects <ArrowIcon className="h-4 w-4"/></a><a href="https://github.com/EpicXp73" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3.5 text-xs font-semibold text-slate-200 transition hover:-translate-y-1 hover:border-white/40 hover:bg-white/[.05]"><GithubIcon className="h-4 w-4"/> GitHub profile</a></div></Reveal>
        <Reveal delay={.16}><div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[.08] pt-6 text-[10px] font-semibold uppercase tracking-[.18em] text-slate-500"><span>Developer</span><span className="h-1 w-1 rounded-full bg-[#8ca8ff]"/><span>Builder</span><span className="h-1 w-1 rounded-full bg-[#8ca8ff]"/><span>Community</span></div></Reveal>
      </div>
      <Reveal delay={.12} className="mx-auto w-full max-w-md lg:max-w-none"><div className="relative">
        <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#8ca8ff]/20 via-transparent to-[#65e6c2]/10 blur-2xl"/>
        <div className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-[#18243a] to-[#0d1421] p-5 shadow-[0_30px_100px_rgba(0,0,0,.35)] sm:p-7">
          <div className="flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.2em] text-slate-400">A little about me</span><span className="font-mono text-[10px] text-[#65e6c2]">01 / PROFILE</span></div>
          <div className="mt-8 grid aspect-[1.12/1] place-items-center overflow-hidden rounded-2xl border border-white/[.08] bg-[radial-gradient(circle_at_50%_35%,rgba(140,168,255,.22),transparent_55%),linear-gradient(145deg,#17243a,#0b111c)]">
            <div className="relative grid h-40 w-40 place-items-center rounded-[2.5rem] border border-[#a9bbff]/30 bg-[#a9bbff]/[.08] shadow-[0_0_80px_rgba(140,168,255,.13)] sm:h-48 sm:w-48"><span className="text-8xl font-semibold tracking-[-.1em] text-[#c4d0ff] sm:text-9xl">M</span><span className="absolute -bottom-3 -right-3 rounded-full border border-[#65e6c2]/30 bg-[#0d1a1c] px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-[#8af0d3]">Mubarak</span></div>
          </div>
          <div className="mt-6 flex items-end justify-between gap-4"><div><p className="text-lg font-semibold tracking-tight text-white">{profile.name}</p><p className="mt-1 text-xs text-slate-400">{profile.role}</p></div><span className="text-2xl text-[#8ca8ff]">✳</span></div>
        </div>
      </div></Reveal>
    </div>
    <Reveal delay={.2}><div id="skills" className="mt-16 scroll-mt-28 border-t border-white/[.08] pt-7"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="text-[10px] font-bold uppercase tracking-[.22em] text-slate-400">Technologies & tools</h2><span className="text-[10px] text-slate-600">CURRENT TOOLKIT</span></div><ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">{software.map((item,index)=><li key={item} className="group flex items-center gap-3 rounded-xl border border-white/[.07] bg-white/[.025] px-4 py-4 transition hover:-translate-y-1 hover:border-[#8ca8ff]/30 hover:bg-[#8ca8ff]/[.05]"><span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[.06] font-mono text-[10px] font-bold text-[#a9bbff]">{["TS","JS","Py","N"][index]??"•"}</span><span className="text-xs font-medium text-slate-300">{item}</span></li>)}</ul></div></Reveal>
  </section>;
}