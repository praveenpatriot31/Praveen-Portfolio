import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const STRENGTHS=["Visual storytelling","Cross-disciplinary thinking","Creative problem solving","AI-assisted production"];

export default function About() {
 const reduce=useReducedMotion();
 return (
  <section id="about" className="border-t border-[#f3ebd6]/10 bg-[#02110c] px-5 py-20 text-[#f3ebd6] sm:px-8 md:px-12 lg:px-20 lg:py-32" aria-labelledby="about-title">
   <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-12 lg:gap-16">
    <motion.div initial={reduce?false:{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.25}} transition={{duration:.8,ease:[.22,1,.36,1]}} className="relative min-h-[440px] overflow-hidden bg-[#07170f] lg:col-span-5 lg:min-h-[620px]">
      <img src="/images/about.jpg" alt="Portrait of Praveen S." decoding="async" className="absolute inset-0 h-full w-full object-cover object-center" loading="lazy"/>
      <div className="absolute inset-0 bg-gradient-to-t from-[#02110c]/80 via-transparent to-transparent"/>
      <p className="absolute bottom-6 left-6 text-[9px] font-semibold uppercase tracking-[.22em] text-[#f3ebd6]/70">Praveen S. / Art Director</p>
    </motion.div>
    <div className="lg:col-span-7 lg:py-8">
      <p className="mb-5 text-[10px] font-semibold uppercase tracking-[.26em] text-[#a8b99c]">About / Perspective</p>
      <h2 id="about-title" className="max-w-3xl text-5xl font-semibold leading-[.9] tracking-[-.06em] sm:text-6xl lg:text-7xl">A creative mind.<br/><span className="text-[#a8b99c]">A clear point of view.</span></h2>
      <p className="mt-7 max-w-2xl text-base leading-8 text-[#f3ebd6]/70">I&apos;m an Art Director at AVR CINEMAX, working across OTT brand communication, film-awards creative direction and movie digital promotions. My practice spans visual design, motion, video, VFX compositing and AI-assisted creative production.</p>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-[#f3ebd6]/50">My approach connects strong visual systems with practical production — keeping ideas clear, adaptable and ready for real-world communication.</p>
      <a href="#experience" className="mt-8 inline-flex min-h-11 items-center gap-3 border-b border-[#a8b99c]/60 pb-2 text-xs font-semibold uppercase tracking-[.14em] text-[#f3ebd6] transition-colors hover:text-[#a8b99c]">Explore experience <ArrowUpRight size={15}/></a>
      <div className="mt-12 grid gap-0 border-t border-[#f3ebd6]/15 pt-6 sm:grid-cols-2">
       {STRENGTHS.map((item,index)=><div key={item} className="flex gap-4 border-b border-[#f3ebd6]/10 py-4 sm:pr-5"><span className="text-[9px] text-[#a8b99c]">0{index+1}</span><span className="text-sm text-[#f3ebd6]/75">{item}</span></div>)}
      </div>
    </div>
   </div>
  </section>
 );
}
