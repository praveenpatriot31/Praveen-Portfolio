import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";

const nav = [["Work","#work"],["Services","#services"],["About","#about"],["Studio","#showreel"],["Contact","#contact"]];

export default function HeroClean() {
  const reduce = useReducedMotion();
  const fade = { hidden:{opacity:0,y:reduce?0:18}, show:{opacity:1,y:0,transition:{duration:.9,ease:[.22,1,.36,1]}} };
  return (
    <section id="top" className="relative isolate min-h-[780px] h-[100svh] max-h-[1100px] overflow-hidden bg-[#02110c] text-[#f3ebd6]">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_45%,rgba(26,66,47,.7),transparent_52%),linear-gradient(115deg,#010805_0%,#02110c_48%,#010805_100%)]"/>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(168,185,156,.16),transparent_42%),linear-gradient(90deg,rgba(2,17,12,.92)_0%,rgba(2,17,12,.28)_38%,rgba(2,17,12,.12)_60%,rgba(2,17,12,.92)_100%)]"/>
      <div className="absolute inset-x-0 bottom-0 -z-0 h-[38%] bg-gradient-to-t from-[#02110c] via-[#02110c]/55 to-transparent"/>
      <div className="pointer-events-none absolute -left-40 top-[38%] -z-10 h-[32rem] w-[32rem] rounded-full bg-[#1a422f]/35 blur-[120px]"/>
      <div className="pointer-events-none absolute -right-40 top-[8%] -z-10 h-[34rem] w-[34rem] rounded-full bg-[#1a422f]/35 blur-[130px]"/>
      <div className="absolute inset-0 -z-10 opacity-[.10]" style={{backgroundImage:"linear-gradient(rgba(243,235,214,.16) 1px, transparent 1px),linear-gradient(90deg,rgba(243,235,214,.12) 1px,transparent 1px)",backgroundSize:"110px 110px"}}/>

      <div className="relative z-20 mx-auto flex h-full max-w-[1800px] flex-col px-6 pb-8 pt-6 sm:px-10 lg:px-[4.5vw]">
        <header className="flex items-center justify-between">
          <a href="#top" className="group flex items-center gap-3" aria-label="Praveen S. Portfolio home">
            <span className="font-serif text-[3.4rem] leading-none text-[#d9b66e] drop-shadow-[0_0_18px_rgba(217,182,110,.22)]">P</span>
            <span className="flex flex-col font-serif text-[1.05rem] leading-tight tracking-[.22em] text-[#f3ebd6]"><span>PRAVEEN S.</span><span className="mt-1 text-[.58rem] tracking-[.52em] text-[#d8c9a3]">PORTFOLIO</span></span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm text-[#f3ebd6]/90 lg:flex xl:gap-10">
            {nav.map(([label,href])=><a key={label} href={href} className="transition-colors hover:text-[#d9b66e]">{label}</a>)}
            <a href="#contact" className="rounded-full border border-[#d9b66e]/80 px-6 py-2 text-[#f3ebd6] transition-all hover:bg-[#d9b66e] hover:text-[#08130d]">Let&apos;s Collaborate <ArrowUpRight size={14} className="ml-2 inline"/></a>
          </nav>
          <a href="#contact" className="rounded-full border border-[#d9b66e]/80 px-4 py-2 text-xs text-[#f3ebd6] lg:hidden">Collaborate <ArrowUpRight size={13} className="ml-1 inline"/></a>
        </header>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_51%_42%,rgba(26,66,47,.58),transparent_38%),radial-gradient(ellipse_at_50%_100%,rgba(26,66,47,.36),transparent_48%)]"/>
          <div className="absolute -top-[18%] left-[23%] h-[120%] w-[12%] -rotate-[8deg] bg-gradient-to-b from-[#a8b99c]/[.02] via-[#1a422f]/[.38] to-transparent blur-2xl"/>
          <div className="absolute -top-[16%] left-[47%] h-[125%] w-[10%] rotate-[7deg] bg-gradient-to-b from-[#a8b99c]/[.04] via-[#1a422f]/[.48] to-transparent blur-2xl"/>
          <div className="absolute -top-[20%] right-[20%] h-[125%] w-[13%] rotate-[11deg] bg-gradient-to-b from-[#a8b99c]/[.03] via-[#1a422f]/[.34] to-transparent blur-2xl"/>
          <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#010805] via-[#02110c]/70 to-transparent"/>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,transparent_5%,rgba(2,17,12,.12)_52%,#010805_100%)]"/>
        </div>

        <div className="relative z-10 grid flex-1 grid-cols-1 items-start pt-20 sm:pt-24 lg:grid-cols-[.9fr_1.1fr] lg:pt-[5.5vh]">
          <motion.div variants={fade} initial="hidden" animate="show" className="max-w-[350px]">
            <p className="text-[10px] uppercase leading-[2.1] tracking-[.18em] text-[#f3ebd6]/85 sm:text-xs">ART DIRECTION <span className="px-2 text-[#d9b66e]">/</span> BRANDING <span className="px-2 text-[#d9b66e]">/</span> DESIGN<br/>MOTION <span className="px-2 text-[#d9b66e]">/</span> VIDEO <span className="px-2 text-[#d9b66e]">/</span> VFX <span className="px-2 text-[#d9b66e]">/</span> AI CREATIVE</p>
            <div className="mb-7 mt-10 h-px w-14 bg-[#d9b66e]"/>
            <p className="max-w-[330px] font-serif text-[clamp(1.15rem,1.8vw,1.55rem)] leading-[1.35] text-[#f3ebd6]">I craft immersive visual stories, powerful brand identities and digital experiences that engage, inspire and create impact.</p>
          </motion.div>

          <motion.div variants={fade} initial="hidden" animate="show" transition={{delay:.16}} className="mt-8 text-left lg:ml-auto lg:mt-0 lg:w-[390px]">
            <h1 className="font-serif text-[clamp(2.8rem,5vw,4.8rem)] leading-[.98] tracking-[-.045em] text-[#e4c27d] drop-shadow-[0_3px_24px_rgba(217,182,110,.14)]">PRAVEEN S.</h1>
            <p className="mt-3 text-[10px] uppercase tracking-[.28em] text-[#f3ebd6]/85 sm:text-xs">ART DIRECTOR &amp; CREATIVE LEAD</p>
            <div className="mb-5 mt-8 h-px w-9 bg-[#d9b66e]"/>
            <div className="grid max-w-[420px] grid-cols-3 divide-x divide-[#d9b66e]/40">
              <div className="pr-4"><p className="font-serif text-4xl text-[#e4c27d]">5+</p><p className="mt-1 text-[9px] uppercase leading-[1.7] tracking-[.13em]">Years<br/>Experience</p></div>
              <div className="px-4"><p className="font-serif text-2xl text-[#e4c27d]">Brand</p><p className="mt-2 text-[9px] uppercase leading-[1.7] tracking-[.13em]">Identity &amp;<br/>Campaigns</p></div>
              <div className="pl-4"><p className="font-serif text-2xl text-[#e4c27d]">4+</p><p className="mt-2 text-[9px] uppercase leading-[1.7] tracking-[.13em]">Creative<br/>Disciplines</p></div>
            </div>
          </motion.div>
        </div>

        <div className="pointer-events-none absolute bottom-[13%] left-1/2 z-10 w-[94%] -translate-x-1/2 text-center sm:bottom-[12%]">
          <p className="select-none whitespace-nowrap font-serif text-[clamp(4.2rem,16.3vw,15rem)] leading-[.78] tracking-[-.075em] text-transparent [background:linear-gradient(180deg,#f6dda0_0%,#c99b4b_48%,#f0d28b_68%,#8d672e_100%)] bg-clip-text drop-shadow-[0_8px_26px_rgba(0,0,0,.65)]">PORTFOLIO</p>
          <div className="mx-auto mt-5 flex max-w-[760px] items-center justify-center gap-4 text-[8px] uppercase tracking-[.34em] text-[#f3ebd6]/90 sm:text-[10px] sm:tracking-[.48em]"><span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d9b66e]/80"/><span>STRATEGY&nbsp; · &nbsp;DESIGN&nbsp; · &nbsp;PRODUCTION&nbsp; · &nbsp;IMPACT</span><span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d9b66e]/80"/></div>
        </div>

        <div className="relative z-20 flex flex-wrap items-center gap-3">
          <a href="#work" className="inline-flex min-h-12 items-center gap-4 rounded-md bg-gradient-to-b from-[#f0d28b] to-[#bd8c3f] px-7 text-sm font-medium text-[#17130b] shadow-[0_8px_28px_rgba(0,0,0,.25)] transition-transform hover:-translate-y-1">View My Work <ArrowUpRight size={16}/></a>
          <a href="#showreel" className="inline-flex min-h-12 items-center gap-3 rounded-md border border-[#d9b66e]/70 bg-[#02110c]/45 px-6 text-sm text-[#f3ebd6] backdrop-blur-sm transition-colors hover:bg-[#1a422f]/70"><Play size={14} fill="currentColor"/> Showreel</a>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-[19%] right-[7%] z-10 hidden h-32 w-32 items-center justify-center rounded-full border border-[#d9b66e]/45 text-center text-[8px] uppercase tracking-[.25em] text-[#e4c27d] xl:flex">
        <span className="absolute inset-2 rounded-full border border-[#d9b66e]/20"/>
        <span className="relative font-serif text-4xl">✳</span>
        <span className="absolute -top-2 bg-[#02110c] px-2">DESIGNING PURPOSE</span>
        <span className="absolute -bottom-2 bg-[#02110c] px-2">BUILDING BRANDS</span>
      </div>
    </section>
  );
}
