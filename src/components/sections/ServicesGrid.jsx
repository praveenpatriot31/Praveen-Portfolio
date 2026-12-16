import React from "react";

const CAPABILITIES = [
  {number:"01",tag:"DESIGN",title:"Brand & Visual Design",description:"Brand identities, marketing creatives, layouts and visual systems designed for clear, consistent communication.",value:"Clear visual communication"},
  {number:"02",tag:"MOTION / VIDEO",title:"Motion & Video",description:"Video editing and motion graphics for corporate, promotional, social and digital communication.",value:"Polished moving content"},
  {number:"03",tag:"POST-PRODUCTION",title:"VFX & Compositing",description:"Compositing, roto, paint prep, green-screen work and visual integration across post-production workflows.",value:"Integrated final composites"},
  {number:"04",tag:"AI-ASSISTED",title:"AI Creative Workflows",description:"AI-assisted ideation and content exploration used alongside established design, motion and production workflows.",value:"Faster creative exploration"},
];

export default function ServicesGrid() {
  return (
    <section id="services" className="w-full border-b border-[#f3ebd6]/10 bg-[radial-gradient(ellipse_at_88%_8%,rgba(168,185,156,.12),transparent_34%),linear-gradient(150deg,#02110c,#0b2418_55%,#02110c)] px-5 py-20 text-[#f3ebd6] sm:px-8 md:px-12 lg:px-20 lg:py-28" aria-labelledby="services-title">
      <div className="mx-auto max-w-[1400px]">
        <header className="mb-12 grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8"><p className="mb-4 text-[10px] font-semibold uppercase tracking-[.26em] text-[#a8b99c]">Capabilities</p><h2 id="services-title" className="text-4xl font-semibold leading-[.95] tracking-[-.055em] sm:text-5xl lg:text-7xl">How I contribute<br /><span className="text-[#a8b99c]">to creative teams.</span></h2></div>
          <p className="max-w-md text-sm leading-7 text-[#f3ebd6]/55 lg:col-span-4 lg:justify-self-end">Cross-disciplinary capability built around visual thinking, production craft and reliable execution.</p>
        </header>
        <div className="grid gap-px border border-[#f3ebd6]/12 bg-[#f3ebd6]/12 md:grid-cols-2">
          {CAPABILITIES.map(item=><article key={item.number} className="group flex min-h-[260px] flex-col bg-[#07170f] p-6 transition-colors duration-500 hover:bg-[#0b2117] sm:p-9 lg:p-11">
            <div className="flex items-start justify-between gap-6"><span className="font-mono text-[10px] tracking-[.2em] text-[#a8b99c]">{item.number}</span><span className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#f3ebd6]/35">{item.tag}</span></div>
            <div className="mt-10"><h3 className="text-2xl font-semibold tracking-[-.03em] text-[#f3ebd6] sm:text-3xl">{item.title}</h3><p className="mt-4 max-w-xl text-sm leading-7 text-[#f3ebd6]/55">{item.description}</p></div>
            <div className="mt-auto border-t border-[#f3ebd6]/10 pt-5"><p className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#f3ebd6]/35">Contribution</p><p className="mt-1 text-sm text-[#f3ebd6]/75">{item.value}</p></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
