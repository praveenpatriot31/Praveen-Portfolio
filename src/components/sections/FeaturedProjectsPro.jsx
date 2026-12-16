import React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    id: "00",
    title: "AVR CINEMAX",
    category: "Art direction · OTT · Film awards · Movie promotions",
    description: "Creative direction and campaign delivery across the OTT platform, AVR CINEMAX FILM AWARDS 2027 and eight movie digital promotions.",
    href: "#experience",
    linkLabel: "View role & responsibilities",
    visual: "avr",
    eyebrow: "Stories deserve a stage",
  },
  {
    id: "01",
    title: "Paint-O Paints Singapore",
    category: "Paint campaigns · Product visuals · Marketing",
    description: "Colour-led brand communication and marketing creative for a paint brand, with clarity across product and campaign touchpoints.",
    href: "#branding",
    linkLabel: "View brand case study",
    visual: "paint-o",
    eyebrow: "Colour in every layer",
  },
  {
    id: "02",
    title: "Mani Sports & Gifts",
    category: "Retail branding · Promotions · Social creative",
    description: "Sports and gifts brand creative, with project work featured on Instagram.",
    href: "https://www.instagram.com/p/Db8vsFSysS-/?hl=am-et",
    linkLabel: "View Instagram project",
    visual: "mani",
    eyebrow: "Made to be remembered",
  },
  {
    id: "03",
    title: "Cinematrix VFX Studio",
    category: "VFX · Motion graphics · Video · Post-production",
    description: "A screen-focused creative practice built around cinematic imagery, motion-led storytelling and finishing craft.",
    href: "#cinematrix",
    linkLabel: "Explore studio work",
    visual: "cinematrix",
    eyebrow: "Craft the impossible",
  },
];

function ProjectArtwork({ visual }) {
  if (visual === "avr") {
    return (
      <div className="relative h-full min-h-[250px] overflow-hidden bg-[#02110c] text-[#f3ebd6] sm:min-h-[320px]">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(243,235,214,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(243,235,214,.08) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-[#1a422f] sm:h-80 sm:w-80" />
        <div className="absolute right-8 top-8 h-40 w-40 rounded-full border-[24px] border-[#1a422f]/70 sm:right-12 sm:top-10 sm:h-52 sm:w-52" />
        <div className="absolute bottom-0 left-0 h-1 w-full bg-[#1a422f]" />
        <div className="absolute left-6 top-7 sm:left-10 sm:top-10">
          <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#f3ebd6]/65 sm:text-[10px]">OTT · Awards · Film campaigns</p>
          <p className="mt-8 text-[clamp(2.6rem,7vw,6.2rem)] font-black uppercase leading-[0.78] tracking-[-0.075em]">AVR<br />CINEMAX<span className="text-[#1a422f]">.</span></p>
          <p className="mt-5 max-w-[190px] text-[9px] font-semibold uppercase tracking-[0.16em] text-[#f3ebd6]/55 sm:text-[10px]">Art direction for screen culture</p>
        </div>
        <span className="absolute bottom-8 right-6 text-[9px] font-bold uppercase tracking-[0.2em] text-[#f3ebd6]/45 sm:right-10">00 / Current role</span>
      </div>
    );
  }

  if (visual === "paint-o") {
    return (
      <div className="relative h-full min-h-[250px] overflow-hidden bg-[#f4f2ed] text-[#10264a] sm:min-h-[320px]">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[28px] border-[#1161e7]/15 sm:h-80 sm:w-80" />
        <div className="absolute -right-2 top-10 h-40 w-40 rounded-full bg-[#1161e7] sm:h-52 sm:w-52" />
        <div className="absolute right-12 top-20 h-20 w-20 rounded-full bg-[#ffc107] sm:right-20 sm:top-24 sm:h-28 sm:w-28" />
        <div className="absolute bottom-0 left-0 h-3 w-full bg-[#1161e7]" />
        <div className="absolute bottom-3 left-0 flex h-2 w-full">
          {["#e5007d", "#ff8a00", "#ffc107", "#0095e2", "#4caf50", "#8a2be2"].map((color) => (
            <span key={color} className="h-full flex-1" style={{ backgroundColor: color }} />
          ))}
        </div>
        <div className="absolute left-6 top-7 sm:left-10 sm:top-10">
          <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#1161e7] sm:text-[10px]">Singapore · Paint & colour</p>
          <p className="mt-7 text-[clamp(2.5rem,7vw,6rem)] font-black uppercase leading-[0.78] tracking-[-0.075em]">
            Paint-O<br /><span className="text-[#1161e7]">Paints.</span>
          </p>
          <p className="mt-5 max-w-[180px] text-[9px] font-semibold uppercase tracking-[0.16em] text-[#10264a]/60 sm:text-[10px]">Colour-led brand communication</p>
        </div>
        <span className="absolute bottom-9 right-6 text-[9px] font-bold uppercase tracking-[0.2em] text-[#10264a]/60 sm:right-10">01 / Colour system</span>
      </div>
    );
  }

  if (visual === "mani") {
    return (
      <div className="relative h-full min-h-[250px] overflow-hidden bg-[#10100f] text-white sm:min-h-[320px]">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(198,154,85,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(198,154,85,.15) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border border-[#c69a55]/40 sm:h-80 sm:w-80" />
        <div className="absolute -right-2 top-6 h-44 w-44 rounded-full border-[22px] border-[#c69a55]/15 sm:h-56 sm:w-56" />
        <div className="absolute bottom-8 right-8 flex items-end gap-2 sm:bottom-10 sm:right-10">
          {[34, 58, 42, 76, 50].map((height, index) => (
            <span key={height} className="w-3 rounded-t-sm bg-[#c69a55]/80 sm:w-4" style={{ height: height + "px", opacity: 1 - index * 0.12 }} />
          ))}
        </div>
        <div className="absolute left-6 top-7 sm:left-10 sm:top-10">
          <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#c69a55] sm:text-[10px]">Sports · Gifts · Retail</p>
          <p className="mt-8 text-[clamp(3rem,8vw,7rem)] font-black uppercase leading-[0.76] tracking-[-0.08em]">MANI<span className="text-[#c69a55]">.</span></p>
          <p className="mt-4 max-w-[190px] text-[9px] font-medium uppercase tracking-[0.16em] text-white/55 sm:text-[10px]">Promotional design & brand communication</p>
        </div>
        <span className="absolute bottom-8 left-6 text-[9px] font-bold uppercase tracking-[0.2em] text-white/45 sm:left-10">02 / Retail creative</span>
      </div>
    );
  }

  if (visual === "cinematrix") {
    return (
      <div className="relative h-full min-h-[250px] overflow-hidden bg-[#0a0b10] text-white sm:min-h-[320px]">
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 75% 35%, rgba(26,66,47,.38), transparent 34%), radial-gradient(ellipse at 40% 100%, rgba(80,95,145,.3), transparent 45%)" }} />
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(120deg, transparent 0 42%, rgba(255,255,255,.22) 42.2%, transparent 42.5%), linear-gradient(120deg, transparent 0 56%, rgba(26,66,47,.65) 56.2%, transparent 56.5%)" }} />
        <div className="absolute right-8 top-8 h-24 w-24 rounded-full border border-[#1a422f]/50 sm:right-12 sm:top-10 sm:h-36 sm:w-36" />
        <div className="absolute right-12 top-12 h-16 w-16 rounded-full border border-white/20 sm:right-16 sm:top-14 sm:h-28 sm:w-28" />
        <div className="absolute bottom-0 left-0 h-1 w-full bg-[#1a422f]" />
        <div className="absolute left-6 top-7 sm:left-10 sm:top-10">
          <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-[#1a422f] sm:text-[10px]">VFX · Motion · Post</p>
          <p className="mt-8 text-[clamp(2.3rem,6.5vw,5.8rem)] font-black uppercase leading-[0.78] tracking-[-0.075em]">CINE<br />MATRIX<span className="text-[#1a422f]">.</span></p>
          <p className="mt-5 max-w-[190px] text-[9px] font-semibold uppercase tracking-[0.16em] text-white/55 sm:text-[10px]">Cinematic visual storytelling</p>
        </div>
        <span className="absolute bottom-8 right-6 text-[9px] font-bold uppercase tracking-[0.2em] text-white/45 sm:right-10">03 / Image craft</span>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[280px] overflow-hidden bg-[#e7ff4f] text-[#151515] sm:min-h-[360px]">
      <div className="absolute -right-10 -top-20 h-64 w-64 rotate-12 border-[24px] border-[#151515]/10 sm:h-80 sm:w-80" />
      <div className="absolute right-[18%] top-[18%] h-28 w-28 rotate-12 border-[12px] border-[#151515]/15 sm:h-40 sm:w-40" />
      <div className="absolute bottom-0 right-0 h-24 w-24 rounded-tl-full bg-[#1a422f] sm:h-32 sm:w-32" />
      <div className="absolute left-6 top-7 sm:left-10 sm:top-10">
        <p className="text-[9px] font-bold uppercase tracking-[0.24em] sm:text-[10px]">Identity · Campaign · Design</p>
        <p className="mt-8 text-[clamp(2.7rem,7.5vw,6.5rem)] font-black uppercase leading-[0.74] tracking-[-0.085em]">Make<br />Changes<span className="text-[#1a422f]">.</span></p>
        <p className="mt-5 max-w-[180px] text-[9px] font-semibold uppercase tracking-[0.16em] text-black/60 sm:text-[10px]">Visual communication with intent</p>
      </div>
      <div className="absolute bottom-8 left-6 flex items-center gap-2 sm:left-10">
        <span className="h-2 w-2 rounded-full bg-[#1a422f]" />
        <span className="text-[9px] font-bold uppercase tracking-[0.2em]">Ideas into impact</span>
      </div>
    </div>
  );
}

export default function FeaturedProjectsPro() {
  return (
    <section id="work" className="relative overflow-hidden border-t border-white/[0.06] bg-[#02110c] px-5 py-16 text-white sm:px-6 md:px-12 md:py-20 lg:px-16 xl:px-20" aria-labelledby="selected-work-title">
      <div className="mx-auto max-w-[1440px]">
        <header className="mb-8 flex flex-col justify-between gap-5 border-b border-white/10 pb-6 sm:gap-7 md:flex-row md:items-end lg:mb-10 lg:pb-8">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#f3ebd6]/60">Portfolio / Selected Work</p>
            <h2 id="selected-work-title" className="max-w-4xl text-5xl font-black uppercase leading-[0.86] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Work that<br className="hidden sm:block" /> makes a mark<span className="text-[#f3ebd6]/55">.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#f3ebd6]/65 sm:text-base sm:leading-7">
            A selection of art direction, OTT campaigns, film-awards creative, brand communication, retail design and cinematic post-production.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:gap-5">
          {PROJECTS.map((project, index) => (
            <a
              key={project.id}
              id={project.id === "01" ? "paint-o" : project.id === "02" ? "mani-group" : undefined}
              href={project.href}
              target={project.href.startsWith("https://") ? "_blank" : undefined}
              rel={project.href.startsWith("https://") ? "noreferrer" : undefined}
              className="group block rounded-xl border border-white/[0.10] bg-white/[0.02] p-2 sm:rounded-2xl sm:p-2.5 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f] motion-reduce:transform-none"
              aria-label={`${project.title}: ${project.linkLabel}`}
            >
              <div className="relative overflow-hidden rounded-lg sm:rounded-xl">
                <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015] motion-reduce:transform-none">
                  <ProjectArtwork visual={project.visual} />
                </div>
                <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full sm:h-10 sm:w-10 border border-white/20 bg-black/30 text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-[#1a422f]">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
                <span className="absolute left-3 top-3 rounded-full sm:left-4 sm:top-4 border border-black/10 bg-white/80 px-3 py-1.5 text-[9px] font-bold tracking-[0.16em] text-black/70 backdrop-blur-sm">{project.id}</span>
              </div>
              <div className="flex flex-col gap-3 px-2 pb-2 pt-4 sm:gap-4 sm:px-3 sm:pb-3 sm:pt-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase leading-5 tracking-[0.16em] text-[#6b927b]">{project.category}</p>
                  <h3 className="mt-2 text-lg font-bold tracking-[-0.035em] transition-colors duration-300 group-hover:text-white sm:text-xl lg:text-2xl">{project.title}</h3>
                  <p className="mt-2 max-w-xl text-xs leading-5 text-[#f3ebd6]/65 sm:text-sm sm:leading-6">{project.description}</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-2 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/65 transition-colors group-hover:text-white">
                  {project.linkLabel} <ArrowDownRight size={14} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs leading-6 text-[#f3ebd6]/55 sm:flex-row sm:items-center sm:justify-between">
          <span>Four featured projects across OTT, film campaigns, brand communication and VFX.</span>
          <span className="text-[#f3ebd6]/40">Explore each discipline below for supporting project material.</span>
        </div>
      </div>
    </section>
  );
}
