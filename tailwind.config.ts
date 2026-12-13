import type { Config } from "tailwindcss";
const config:Config={
  content:["./components/**/*.{js,ts,jsx,tsx,mdx}","./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme:{extend:{
    colors:{background:"#080b12",surface:"#0e1521",ink:"#edf2fb",muted:"#94a3b8",accent:"#a9bbff",mint:"#65e6c2",line:"rgba(148,163,184,.14)"},
    fontFamily:{sans:["var(--font-sans)","Arial","Helvetica","sans-serif"],mono:["var(--font-mono)","ui-monospace","monospace"]},
    boxShadow:{panel:"0 24px 70px rgba(0,0,0,.28)",glow:"0 0 80px rgba(140,168,255,.13)"},
    keyframes:{fadeUp:{from:{opacity:"0",transform:"translateY(16px)"},to:{opacity:"1",transform:"translateY(0)"}}},
    animation:{fadeUp:"fadeUp .5s ease-out both"}
  }},
  plugins:[]
};
export default config;