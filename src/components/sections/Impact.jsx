import React from "react";

const FOCUS = [
  ["01", "Art Direction", "Creative direction and visual systems"],
  ["02", "Brand & Campaigns", "Identity, OTT and film communication"],
  ["03", "Motion & Post", "Editing, motion graphics and compositing"],
];

export default function Impact() {
  return (
    <section className="border-y border-[#f3ebd6]/10 bg-[#07170f] px-5 py-20 text-[#f3ebd6] sm:px-8 md:px-12 lg:py-28 xl:px-20" aria-labelledby="impact-title">
      <div className="mx-auto max-w-[1400px]">
        <header className="mb-12 max-w-3xl">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[.26em] text-[#a8b99c]">A multidisciplinary practice</p>
          <h2 id="impact-title" className="text-4xl font-semibold leading-[.98] tracking-[-.055em] sm:text-5xl lg:text-7xl">One perspective.<br /><span className="text-[#a8b99c]">Many ways to make.</span></h2>
        </header>
        <div className="grid border-y border-[#f3ebd6]/15 md:grid-cols-3 md:divide-x md:divide-[#f3ebd6]/15">
          {FOCUS.map(([number,title,description]) => (
            <article key={number} className="border-b border-[#f3ebd6]/10 py-7 last:border-0 md:border-b-0 md:px-7 md:py-9 md:first:pl-0">
              <p className="text-[10px] tracking-[.2em] text-[#a8b99c]">{number}</p>
              <h3 className="mt-8 text-xl font-semibold tracking-[-.03em] sm:text-2xl">{title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-6 text-[#f3ebd6]/55">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm leading-7 text-[#f3ebd6]/55 sm:text-base">A connected approach to visual storytelling — from the first idea and creative direction through design, motion and final delivery.</p>
      </div>
    </section>
  );
}
