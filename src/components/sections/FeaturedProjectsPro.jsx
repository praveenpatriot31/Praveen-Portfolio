import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const PROJECTS = [
  {id:"01",title:"AVR CINEMAX",category:"OTT · Film Awards · Movie Promotions",description:"Creative direction and campaign delivery across the OTT platform, AVR CINEMAX FILM AWARDS 2027 and eight movie digital promotions.",href:"#experience",label:"Explore current role",image:"/images/hero.jpg",tone:"dark"},
  {id:"02",title:"Paint-O Paints",category:"Brand Identity · Singapore",description:"Colour-led brand identity and visual communication across product, marketing and brand touchpoints.",href:"#branding",label:"View brand case study",image:null,tone:"light"},
  {id:"03",title:"Mani Sports & Gifts",category:"Retail · Brand Communication",description:"Retail brand and promotional creative connected to Mani Sports & Gifts and the wider Mani Group presentation.",href:"#mani-group",label:"View case study",image:null,tone:"dark"},
  {id:"04",title:"Cinematrix VFX Studio",category:"Motion · VFX · Post-production",description:"A creative production identity shaped around cinematic visual storytelling, motion and finishing craft.",href:"#cinematrix",label:"Explore studio work",image:null,tone:"dark"},
];

function ProjectVisual({project}) {
  if(project.image) return <div className="relative aspect-[16/10] overflow-hidden bg-[#07170f]"><img src={project.image} alt="" className="h-full w-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.035]" loading="lazy"/><div className="absolute inset-0 bg-gradient-to-t from-[#02110c]/80 via-transparent to-transparent"/></div>;
  const isPaint=project.id==="02";
  return <div className={`relative aspect-[16/10] overflow-hidden ${isPaint?"bg-[#f3ebd6] text-[#02110c]":"bg-[#07170f] text-[#f3ebd6]"}`}>
    <div className={`absolute -right-12 -top-16 h-[85%] aspect-square rounded-full border ${isPaint?"border-[#02110c]/15":"border-[#a8b99c]/20"}`}/>
    <div className={`absolute right-[12%] top-[12%] h-[55%] aspect-square rounded-full border-[24px] ${isPaint?"border-[#1a422f]/15":"border-[#1a422f]/60"}`}/>
    <div className="absolute bottom-6 left-6 sm:bottom-9 sm:left-9"><p className={`text-[9px] uppercase tracking-[.24em] ${isPaint?"text-[#1a422f]":"text-[#a8b99c]"}`}>Project / {project.id}</p><p className="mt-5 text-[clamp(2.5rem,6vw,5.8rem)] font-semibold uppercase leading-[.82] tracking-[-.075em]">{isPaint?<>PAINT-O<br/>PAINTS.</>:<>MANI<br/>SPORTS.</>}</p></div>
  </div>;
}

export default function FeaturedProjectsPro() {
  const reduce=useReducedMotion();
  return (
    <section id="work" className="relative bg-[#02110c] px-5 py-20 text-[#f3ebd6] sm:px-8 md:px-12 md:py-28 lg:px-16 xl:px-20" aria-labelledby="selected-work-title">
      <div className="mx-auto max-w-[1440px]">
        <header className="mb-12 grid gap-8 border-b border-[#f3ebd6]/15 pb-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8"><p className="mb-4 text-[10px] font-semibold uppercase tracking-[.26em] text-[#a8b99c]">Portfolio / Selected Work</p><h2 id="selected-work-title" className="text-5xl font-semibold leading-[.9] tracking-[-.06em] sm:text-6xl lg:text-8xl">Selected work.<br/><span className="text-[#a8b99c]">Made with intent.</span></h2></div>
          <p className="max-w-md text-sm leading-7 text-[#f3ebd6]/55 md:col-span-4 md:justify-self-end">A focused selection across entertainment, identity, retail and creative production.</p>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project,index)=><motion.a key={project.id} href={project.href} initial={reduce?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:.65,delay:reduce?0:(index%2)*.08,ease:[.22,1,.36,1]}} className="group min-w-0 border border-[#f3ebd6]/10 bg-[#07170f] p-3 transition-colors duration-500 hover:border-[#a8b99c]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8b99c]">
            <ProjectVisual project={project}/>
            <div className="flex items-start justify-between gap-4 px-3 pb-3 pt-5 sm:px-5 sm:pb-5">
              <div><p className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#a8b99c]">{project.category}</p><h3 className="mt-2 text-xl font-semibold tracking-[-.04em] sm:text-2xl">{project.title}</h3><p className="mt-3 max-w-xl text-xs leading-6 text-[#f3ebd6]/55 sm:text-sm">{project.description}</p></div>
              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-[#f3ebd6]/15 text-[#a8b99c] transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:border-[#a8b99c]/50"><ArrowUpRight size={16}/></span>
            </div>
            <div className="mx-3 border-t border-[#f3ebd6]/10 py-3 text-[9px] font-semibold uppercase tracking-[.16em] text-[#f3ebd6]/40 sm:mx-5">{project.label}</div>
          </motion.a>)}
        </div>
      </div>
    </section>
  );
}
