import type { Metadata, Viewport } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import { siteDescription, siteKeywords, siteTitle, siteUrl, socialImage } from "@/lib/site";
const inter = Inter({ subsets:["latin"], variable:"--font-sans", display:"swap" });
const mono = Space_Mono({ subsets:["latin"], weight:["400","700"], variable:"--font-mono", display:"swap" });
export const metadata:Metadata = {
  metadataBase:new URL(siteUrl),
  title:{default:siteTitle,template:"%s | Mubarak"},
  description:siteDescription,
  applicationName:"Mubarak Portfolio",
  keywords:siteKeywords,
  authors:[{name:"Mubarak",url:"https://github.com/EpicXp73"}],
  creator:"Mubarak",
  alternates:{canonical:"/"},
  openGraph:{type:"website",locale:"en_US",url:siteUrl,siteName:"Mubarak Portfolio",title:siteTitle,description:siteDescription,images:[{url:socialImage,width:1200,height:630,alt:"Mubarak — Developer & Creator"}]},
  twitter:{card:"summary_large_image",title:siteTitle,description:siteDescription,images:[socialImage]},
  robots:{index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},
};
export const viewport:Viewport={themeColor:"#080b12",width:"device-width",initialScale:1, colorScheme:"dark"};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" className={`${inter.variable} ${mono.variable}`}><body className="font-sans antialiased">{children}</body></html>;
}