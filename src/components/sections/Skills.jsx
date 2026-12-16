import React from "react";

const SKILL_GROUPS = [
  { number:"01",title:"Design & Visual Communication",description:"Capabilities for brand, campaign and digital communication.",items:["Graphic Design","Brand Design","Visual Storytelling","Layout & Composition","Marketing Creatives","Presentation Design"] },
  { number:"02",title:"Motion, Video & VFX",description:"Production across editing, motion design and compositing.",items:["Video Editing","Motion Graphics","VFX Compositing","Roto & Paint Prep","Post-Production","Content Production"] },
  { number:"03",title:"Creative Software",description:"Tools used across design, video, compositing and 3D.",items:["Photoshop","Illustrator","After Effects","Premiere Pro","Nuke","DaVinci Resolve","Blender","Unreal Engine"] },
  { number:"04",title:"AI-Assisted Creative",description:"Tools for ideation, visual exploration and production support.",ai:true,items:["Higgsfield","Runway","Midjourney","Kling AI","Veo","Adobe Firefly","ChatGPT"] },
];

export default function SkillsMatrix() {
  return (
    <section id="skills" className="w-full border-y border-[#f3ebd6]/10 bg-[#06140d] px-5 py-20 text-[#f3ebd6] sm:px-8 md:px-12 lg:px-20 lg:py-28" aria-labelledby="skills-title">
      <div className="mx-auto max-w-[1400px]">
        <header className="mb-12 grid gap-7 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8"><p className="mb-4 text-[10px] font-semibold uppercase tracking-[.26em] text-[#a8b99c]">Skills & Tools</p><h2 id="skills-title" className="text-4xl font-semibold leading-[.95] tracking-[-.055em] sm:text-5xl lg:text-7xl">Creative thinking.<br /><span className="text-[#a8b99c]">Production craft.</span></h2></div>
          <p className="max-w-md text-sm leading-7 text-[#f3ebd6]/55 lg:col-span-4 lg:justify-self-end">A practical mix of visual design, motion, video, VFX and AI-assisted production capabilities.</p>
        </header>
        <div className="grid gap-px overflow-hidden border border-[#f3ebd6]/12 bg-[#f3ebd6]/12 md:grid-cols-2">
          {SKILL_GROUPS.map(group=><article key={group.number} className="bg-[#07170f] p-6 sm:p-9 lg:p-11">
            <div className="flex items-start justify-between gap-4"><span className="font-mono text-[10px] tracking-[.2em] text-[#a8b99c]">{group.number}</span>{group.ai&&<span className="border border-[#a8b99c]/30 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[.16em] text-[#a8b99c]">AI-assisted</span>}</div>
            <h3 className="mt-8 text-xl font-semibold tracking-[-.025em] text-[#f3ebd6] sm:text-2xl">{group.title}</h3><p className="mt-3 max-w-lg text-sm leading-6 text-[#f3ebd6]/45">{group.description}</p>
            <ul className="mt-7 flex list-none flex-wrap gap-2 p-0" aria-label={`${group.title} skills`}>{group.items.map(skill=><li key={skill} className={`border px-3.5 py-2 text-xs ${group.ai?"border-[#a8b99c]/20 bg-[#a8b99c]/[.04] text-[#f3ebd6]/75":"border-[#f3ebd6]/10 bg-[#f3ebd6]/[.025] text-[#f3ebd6]/60"}`}>{skill}</li>)}</ul>
          </article>)}
        </div>
        <div className="mt-7 flex flex-col gap-2 border-t border-[#f3ebd6]/10 pt-5 text-[10px] font-semibold uppercase tracking-[.18em] text-[#f3ebd6]/35 sm:flex-row sm:justify-between"><span>Capabilities first</span><span>Tools support the work</span></div>
      </div>
    </section>
  );
}
