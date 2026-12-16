import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";

const services = ["Art Direction","Visual Design","Motion & Film","VFX + AI"];
const workItems = [
  ["AVR CINEMAX","OTT / Film Awards / Promotions"],
  ["PAINT-O PAINTS","Brand Identity / Singapore"],
  ["MANI GROUP","Retail / Brand Communication"],
];

export default function HeroClean() {
  const reduce = useReducedMotion();
  const intro = { hidden:{opacity:0,y:reduce?0:24}, show:{opacity:1,y:0,transition:{duration:.8,ease:[.22,1,.36,1]}} };
  return (
    <section id="top" className="relative min-h-[92svh] overflow-hidden bg-[#02110c] px-5 pb-7 pt-5 text-[#f3ebd6] sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_24%,rgba(126,166,125,.34),transparent_32%),radial-gradient(ellipse_at_8%_68%,rgba(26,66,47,.72),transparent_38%),radial-gradient(ellipse_at_50%_110%,rgba(72,111,78,.32),transparent_42%),linear-gradient(125deg,#02110c_8%,#0b2418_48%,#02110c_100%)]"/><div className="pointer-events-none absolute -right-32 top-20 h-[28rem] w-[28rem] rounded-full bg-[#a8b99c]/10 blur-[110px]"/><div className="pointer-events-none absolute -bottom-40 left-[28%] h-[26rem] w-[26rem] rounded-full bg-[#1a422f]/50 blur-[100px]"/>
      <div className="pointer-events-none absolute inset-0 opacity-[.07]" style={{backgroundImage:"linear-gradient(rgba(243,235,214,.2) 1px, transparent 1px),linear-gradient(90deg,rgba(243,235,214,.2) 1px,transparent 1px)",backgroundSize:"90px 90px"}}/>
      <div className="relative z-10 mx-auto flex min-h-[calc(92svh-3rem)] max-w-[1600px] flex-col">
        <header className="flex items-center justify-between border-b border-[#f3ebd6]/15 pb-4">
          <a href="#top" className="text-xs font-bold tracking-[.28em]">PRAVEEN S<span className="text-[#a8b99c]">.</span></a>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 text-[10px] font-semibold uppercase tracking-[.2em] text-[#f3ebd6]/55 md:flex">
            <a href="#work" className="transition-colors hover:text-[#f3ebd6]">Work</a><a href="#about" className="transition-colors hover:text-[#f3ebd6]">About</a><a href="#experience" className="transition-colors hover:text-[#f3ebd6]">Experience</a><a href="#contact" className="transition-colors hover:text-[#f3ebd6]">Contact</a>
          </nav>
          <a href="#contact" className="border border-[#f3ebd6]/25 px-4 py-2 text-[9px] font-semibold uppercase tracking-[.16em] transition-colors hover:border-[#a8b99c] hover:text-[#a8b99c]">Let&apos;s talk <ArrowUpRight size={12} className="ml-2 inline"/></a>
        </header>

        <div className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-8 lg:py-14">
          <motion.div variants={intro} initial="hidden" animate="show" className="relative z-10">
            <p className="mb-7 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[.28em] text-[#a8b99c]"><span className="h-px w-8 bg-[#a8b99c]"/>Art Director / Creative Visual Designer</p>
            <h1 className="text-[clamp(3.8rem,10.2vw,9.7rem)] font-semibold leading-[.78] tracking-[-.085em]">
              I MAKE<br/><span className="bg-gradient-to-r from-[#a8b99c] via-[#d6dec8] to-[#6f987d] bg-clip-text text-transparent">VISUALS</span><br/>THAT MOVE<span className="text-[#a8b99c]">.</span>
            </h1>
            <p className="mt-8 max-w-xl text-sm leading-7 text-[#f3ebd6]/65 sm:text-base sm:leading-8">I create visual identities, brand experiences, film campaigns and motion-led content through art direction, design and creative production.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className="inline-flex min-h-12 items-center gap-4 bg-[#f3ebd6] px-6 text-[10px] font-bold uppercase tracking-[.15em] text-[#02110c] transition-all duration-500 hover:bg-[#a8b99c]">View selected work <ArrowUpRight size={15}/></a>
              <a href="https://d2ol7oe51mr4n9.cloudfront.net/user_37s6zTAV81uzkNV1i8wZc5DcnsQ/52dcb535-03b1-43fe-b536-5d4be7682118.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-3 border border-[#f3ebd6]/25 px-5 text-[10px] font-semibold uppercase tracking-[.15em] transition-colors hover:border-[#a8b99c] hover:text-[#a8b99c]"><Download size={14}/> CV</a>
            </div>
          </motion.div>

          <motion.div initial={reduce?false:{opacity:0,scale:.97,y:18}} animate={{opacity:1,scale:1,y:0}} transition={{duration:1,delay:.12,ease:[.22,1,.36,1]}} className="relative mx-auto w-full max-w-[680px] lg:ml-auto">
            <div className="relative aspect-[5/4] overflow-hidden border border-[#d6dec8]/20 bg-[radial-gradient(ellipse_at_55%_20%,rgba(168,185,156,.35),transparent_38%),linear-gradient(145deg,#183b2b,#06170f_58%,#02110c)] shadow-[0_30px_100px_rgba(0,0,0,.4)]">
              <img src="/images/hero.jpeg" alt="Creative portrait and visual work of Praveen S." className="h-full w-full object-cover object-center opacity-80" fetchPriority="high"/>
              <div className="absolute inset-0 bg-gradient-to-tr from-[#02110c]/80 via-transparent to-[#a8b99c]/15"/><div className="absolute -right-12 top-1/4 h-56 w-56 rounded-full bg-[#a8b99c]/20 blur-[75px]"/>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,transparent_15%,rgba(2,17,12,.35)_85%)]"/>
              <div className="absolute left-5 top-5 text-[9px] font-semibold uppercase tracking-[.22em] text-[#f3ebd6]/65">Selected visual language</div>
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-5">
                <div><p className="text-[9px] uppercase tracking-[.22em] text-[#a8b99c]">PRAVEEN S.</p><p className="mt-2 text-xl font-semibold tracking-[-.04em] sm:text-2xl">Ideas into imagery.</p></div>
                <span className="border border-[#f3ebd6]/25 px-3 py-2 text-[9px] uppercase tracking-[.16em] text-[#f3ebd6]/70">Bengaluru · India</span>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {workItems.map(([title,sub])=><div key={title} className="border-t border-[#f3ebd6]/20 pt-3"><p className="text-[9px] font-semibold tracking-[.16em]">{title}</p><p className="mt-1 text-[9px] leading-4 text-[#f3ebd6]/40">{sub}</p></div>)}
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#f3ebd6]/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-5 gap-y-2">{services.map(item=><span key={item} className="text-[9px] font-semibold uppercase tracking-[.16em] text-[#f3ebd6]/55">{item}</span>)}</div>
          <a href="#work" className="inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[.2em] text-[#a8b99c]">Scroll to explore <ArrowDown size={13}/></a>
        </div>
      </div>
    </section>
  );
}
