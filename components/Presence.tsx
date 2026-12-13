"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { DISCORD_ID, activityImage, avatarUrl, msToClock, statusMeta, type LanyardData, type LanyardActivity } from "@/lib/lanyard";
type SocketPayload={op:number;t?:"INIT_STATE"|"PRESENCE_UPDATE";d:unknown};
export default function Presence(){
  const [data,setData]=useState<LanyardData|null>(null);
  const [error,setError]=useState(false);
  const [now,setNow]=useState(()=>Date.now());
  const heartbeat=useRef<ReturnType<typeof setInterval>|null>(null);
  useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer);},[]);
  useEffect(()=>{
    let socket:WebSocket|null=null;let retry:ReturnType<typeof setTimeout>|null=null;let closed=false;
    const poll=async()=>{try{const response=await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`);if(!response.ok)throw new Error("Presence request failed");const json=await response.json();if(json?.success){setData(json.data as LanyardData);setError(false);}else setError(true);}catch{setError(true);}};
    const connect=()=>{try{socket=new WebSocket("wss://api.lanyard.rest/socket");}catch{void poll();return;}
      socket.onmessage=(event:MessageEvent<string>)=>{let message:SocketPayload;try{message=JSON.parse(event.data) as SocketPayload;}catch{return;}
        if(message.op===1){const payload=message.d as {heartbeat_interval?:number};const interval=Number(payload?.heartbeat_interval)||30000;socket?.send(JSON.stringify({op:2,d:{subscribe_to_id:DISCORD_ID}}));if(heartbeat.current)clearInterval(heartbeat.current);heartbeat.current=setInterval(()=>{if(socket?.readyState===WebSocket.OPEN)socket.send(JSON.stringify({op:3}));},interval);}
        if(message.op===0&&(message.t==="INIT_STATE"||message.t==="PRESENCE_UPDATE")){setData(message.d as LanyardData);setError(false);}
      };
      socket.onerror=()=>{void poll();};
      socket.onclose=()=>{if(heartbeat.current)clearInterval(heartbeat.current);if(!closed)retry=setTimeout(connect,5000);};
    };
    connect();return()=>{closed=true;if(heartbeat.current)clearInterval(heartbeat.current);if(retry)clearTimeout(retry);socket?.close();};
  },[]);
  const status=data?statusMeta[data.discord_status]:statusMeta.offline;
  const user=data?.discord_user;
  const name=user?.display_name||user?.global_name||user?.username||"Mubarak";
  const custom=data?.activities.find((activity)=>activity.type===4);
  const game=data?.activities.find((activity)=>activity.type!==4&&activity.name!=="Spotify");
  const spotify=data?.spotify??null;
  const start=spotify?.timestamps.start??0;const end=spotify?.timestamps.end??0;
  const progress=spotify&&end>start?Math.min(100,Math.max(0,((now-start)/(end-start))*100)):0;
  return <section id="presence" className="scroll-mt-28 py-16 sm:py-24">
    <Reveal><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="mb-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#65e6c2]">Around the web</p><h2 className="text-3xl font-semibold tracking-[-.05em] text-white sm:text-5xl">Live presence<span className="text-[#8ca8ff]">.</span></h2><p className="mt-3 text-sm text-slate-400">A live snapshot of my Discord activity.</p></div><span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-[9px] font-bold uppercase tracking-[.16em] text-slate-400"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#65e6c2]"/> Live connection</span></div></Reveal>
    <Reveal delay={.08}><div className="mt-8 grid gap-4 lg:grid-cols-2">
      <article className="rounded-2xl border border-white/[.08] bg-[#0e1521] p-5 sm:p-6">
        <div className="flex items-center justify-between"><span className="text-[9px] font-bold uppercase tracking-[.2em] text-slate-500">Discord profile</span><span className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] text-slate-400">DISCORD</span></div>
        <div className="mt-7 flex items-center gap-4"><div className="relative"><img src={user?avatarUrl(user):"https://cdn.discordapp.com/embed/avatars/0.png"} alt={`${name} Discord avatar`} width={76} height={76} className="h-[76px] w-[76px] rounded-2xl border border-white/10 object-cover"/><span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-[3px] border-[#0e1521]" style={{backgroundColor:status.color}}/></div><div className="min-w-0"><h3 className="truncate text-lg font-semibold text-white">{name}</h3><p className="mt-1 truncate text-xs text-slate-500">{user? `@${user.username}`:"Connecting to Discord…"}</p><p className="mt-2 text-[10px] font-semibold uppercase tracking-[.15em]" style={{color:status.color}}>{status.label}</p></div></div>
        {custom?.state&&<p className="mt-6 rounded-xl border border-white/[.07] bg-white/[.025] px-4 py-3 text-xs text-slate-300">{custom.emoji?.name? `${custom.emoji.name} `:""}{custom.state}</p>}
        <div className="mt-6 flex flex-wrap gap-2">{data?.active_on_discord_desktop&&<span className="rounded-full bg-white/[.05] px-3 py-1.5 text-[9px] text-slate-400">Desktop</span>}{data?.active_on_discord_mobile&&<span className="rounded-full bg-white/[.05] px-3 py-1.5 text-[9px] text-slate-400">Mobile</span>}{data?.active_on_discord_web&&<span className="rounded-full bg-white/[.05] px-3 py-1.5 text-[9px] text-slate-400">Web</span>}</div>
        {error&&!data&&<p role="status" className="mt-4 text-xs text-slate-500">Discord presence is temporarily unavailable.</p>}
      </article>
      <article className="flex min-h-[250px] flex-col rounded-2xl border border-white/[.08] bg-[#0e1521] p-5 sm:p-6">
        <div className="flex items-center justify-between"><span className="text-[9px] font-bold uppercase tracking-[.2em] text-slate-500">Now playing</span><span className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] text-slate-400">{spotify?"SPOTIFY":game?"ACTIVITY":"STATUS"}</span></div>
        {spotify?<div className="mt-7 flex gap-4"><img src={spotify.album_art_url} alt={spotify.album} width={88} height={88} className="h-[88px] w-[88px] rounded-xl border border-white/10 object-cover"/><div className="min-w-0 flex-1"><p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#65e6c2]">Listening to Spotify</p><p className="mt-2 truncate text-lg font-semibold text-white">{spotify.song}</p><p className="mt-1 truncate text-xs text-slate-400">{spotify.artist}</p><div className="mt-5 h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#65e6c2] transition-[width]" style={{width:`${progress}%`}}/></div><div className="mt-2 flex justify-between font-mono text-[9px] text-slate-500"><span>{msToClock(now-start)}</span><span>{msToClock(end-start)}</span></div></div></div>:game?<div className="mt-7 flex items-center gap-4">{activityImage(game)?<img src={activityImage(game) as string} alt={game.name} width={88} height={88} className="h-[88px] w-[88px] rounded-xl border border-white/10 object-cover"/>:<div className="grid h-[88px] w-[88px] place-items-center rounded-xl border border-white/10 bg-white/[.04] text-3xl font-semibold text-[#a9bbff]">{game.name.slice(0,1)}</div>}<div className="min-w-0"><p className="text-[9px] font-bold uppercase tracking-[.18em] text-slate-500">Currently active</p><p className="mt-2 truncate text-lg font-semibold text-white">{game.name}</p>{game.details&&<p className="mt-1 truncate text-xs text-slate-400">{game.details}</p>}{game.state&&<p className="mt-1 truncate text-xs text-slate-500">{game.state}</p>}</div></div>:<div className="grid flex-1 place-items-center py-10 text-center"><div><span className="text-3xl text-slate-600">♫</span><p className="mt-3 text-sm font-medium text-slate-300">Nothing playing right now</p><p className="mt-2 text-xs text-slate-500">Spotify or game activity will appear here.</p></div></div>}
      </article>
    </div></Reveal>
  </section>;
}