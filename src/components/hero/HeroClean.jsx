import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";

const credentials = [
  ["OTT BRANDING", "Platform campaigns & visual communication"],
  ["FILM AWARDS", "Event identity & promotional creative"],
  ["8 MOVIE CAMPAIGNS", "Digital promotions & motion assets"],
];

const focusAreas = [
  ["01", "Art Direction", "Visual systems & campaign direction"],
  ["02", "OTT & Film", "Platform identity & film promotions"],
  ["03", "Motion", "Animation, edits & promotional AV"],
  ["04", "VFX + AI", "Compositing & assisted workflows"],
];

export default function HeroClean() {
  const reduce = useReducedMotion();

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#02110c] text-[#f3ebd6]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_38%,rgba(26,66,47,.42),transparent_32%),radial-gradient(circle_at_12%_84%,rgba(255,255,255,.04),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] bg-[size:72px_72px]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] flex-col justify-between px-5 py-5 sm:px-10 sm:py-6 lg:px-16 lg:py-8">
        <nav className="flex items-center justify-between border-b border-[#f3ebd6]/15 pb-5" aria-label="Primary navigation">
          <a href="#top" className="text-sm font-bold tracking-[.28em]" aria-label="Praveen S. home">
            PRAVEEN<span className="text-[#6b927b]">.</span>
          </a>
          <div className="hidden items-center gap-8 text-[11px] font-semibold uppercase tracking-[.22em] text-[#f3ebd6]/65 md:flex">
            <a href="#work" className="transition hover:text-[#f3ebd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#02110c]">Work</a>
            <a href="#social-campaigns-title" className="transition hover:text-[#f3ebd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#02110c]">Campaigns</a>
            <a href="#branding" className="transition hover:text-[#f3ebd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#02110c]">Identity</a>
            <a href="#experience" className="transition hover:text-[#f3ebd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#02110c]">Experience</a>
            <a href="#contact" className="transition hover:text-[#f3ebd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#02110c]">Contact</a>
          </div>
          <a href="#contact" className="touch-manipulation rounded-full border border-[#f3ebd6]/20 px-3 py-2 text-[9px] font-bold uppercase tracking-[.16em] transition hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f] sm:px-4 sm:text-[10px] sm:tracking-[.2em]">
            Available for work
          </a>
        </nav>
        <nav className="mt-4 flex gap-5 overflow-x-auto border-b border-[#f3ebd6]/15 pb-3 text-[10px] font-semibold uppercase tracking-[.16em] text-[#f3ebd6]/65 md:hidden" aria-label="Mobile primary navigation">
          <a href="#work" className="shrink-0 py-1 transition hover:text-[#f3ebd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f]">Work</a>
          <a href="#social-campaigns" className="shrink-0 py-1 transition hover:text-[#f3ebd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f]">Campaigns</a>
          <a href="#branding" className="shrink-0 py-1 transition hover:text-[#f3ebd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f]">Identity</a>
          <a href="#experience" className="shrink-0 py-1 transition hover:text-[#f3ebd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f]">Experience</a>
          <a href="#contact" className="shrink-0 py-1 transition hover:text-[#f3ebd6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f]">Contact</a>
        </nav>

        <div id="top" className="grid items-center gap-10 py-10 sm:gap-12 sm:py-16 lg:grid-cols-[1.08fr_.92fr] lg:gap-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .8, ease: [0.16, 1, .3, 1] }}
          >
            <p className="mb-5 flex items-center gap-3 text-[9px] font-bold uppercase tracking-[.26em] text-[#f3ebd6]/65 sm:mb-6 sm:text-[10px] sm:tracking-[.3em]">
              <span className="h-px w-8 bg-[#1a422f] sm:w-10" /> Art Direction / Visual Design / Motion
            </p>
            <h1 className="max-w-5xl text-[clamp(3.55rem,16vw,9rem)] font-black leading-[.84] tracking-[-.065em] sm:text-[clamp(4rem,9.4vw,9rem)] sm:leading-[.82]">
              I MAKE<br />
              <span className="text-[#6b927b]">VISUALS</span><br />
              THAT MOVE.
            </h1>
            <p className="mt-7 max-w-xl text-[14px] leading-6 text-[#f3ebd6]/75 sm:mt-8 sm:text-lg sm:leading-7">
              Art Director and Creative Visual Designer at AVR CINEMAX. I lead visual communication for the OTT platform, AVR CINEMAX FILM AWARDS 2027 and eight movie digital-promotion campaigns — from campaign design to motion and video.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <a href="#work" className="touch-manipulation inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#f3ebd6] px-6 py-4 text-xs font-bold tracking-[.14em] text-[#02110c] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#02110c] sm:w-auto sm:px-7 sm:tracking-[.18em]">
                VIEW SELECTED WORK <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href="https://d2ol7oe51mr4n9.cloudfront.net/user_37s6zTAV81uzkNV1i8wZc5DcnsQ/52dcb535-03b1-43fe-b536-5d4be7682118.pdf" target="_blank" rel="noopener noreferrer" className="touch-manipulation inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#f3ebd6]/20 px-6 py-4 text-xs font-bold tracking-[.14em] transition hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a422f] focus-visible:ring-offset-2 focus-visible:ring-offset-[#02110c] sm:w-auto sm:px-7 sm:tracking-[.18em]">
                <Download size={15} aria-hidden="true" /> DOWNLOAD CV
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: reduce ? 0 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .9, delay: .12, ease: [0.16, 1, .3, 1] }}
            className="relative mx-auto w-full max-w-[560px]"
          >
            <div className="overflow-hidden rounded-[1.5rem] border border-[#f3ebd6]/15 bg-[#071b13] sm:rounded-[1.75rem]">
              <div className="flex items-center justify-between gap-4 border-b border-[#f3ebd6]/15 px-5 py-4 sm:px-6 sm:py-5">
                <span className="text-[9px] font-semibold uppercase tracking-[.24em] text-[#f3ebd6]/65 sm:text-[10px] sm:tracking-[.28em]">Creative focus</span>
                <span className="flex shrink-0 items-center gap-2 text-[8px] uppercase tracking-[.16em] text-[#f3ebd6]/50 sm:text-[9px] sm:tracking-[.2em]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6b927b]" /> Available
                </span>
              </div>

              <div className="grid grid-cols-2">
                {focusAreas.map(([number, title, description]) => (
                  <div key={number} className="group min-h-[132px] border-b border-r border-[#f3ebd6]/15 p-5 transition hover:bg-[#f3ebd6]/[0.035] last:border-r-0 [&:nth-child(2n)]:border-r-0 sm:min-h-[150px] sm:p-6">
                    <p className="text-[9px] font-bold tracking-[.22em] text-[#6b927b]">{number}</p>
                    <h2 className="mt-6 text-lg font-bold tracking-tight text-[#f3ebd6] sm:mt-7 sm:text-xl">{title}</h2>
                    <p className="mt-2 max-w-[150px] text-[11px] leading-5 text-[#f3ebd6]/65 sm:text-xs">{description}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#f3ebd6]/15 px-5 py-4 sm:px-6 sm:py-5">
                <p className="text-[9px] uppercase tracking-[.18em] text-[#f3ebd6]/50 sm:text-[10px] sm:tracking-[.22em]">OTT × Film Awards × Movie Campaigns</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 border-t border-[#f3ebd6]/15 pt-4 sm:grid-cols-3 sm:pt-5">
          {credentials.map(([value, label], index) => (
            <div key={value} className="flex items-start gap-3 border-b border-[#f3ebd6]/10 py-3 last:border-0 sm:border-b-0 sm:border-r sm:px-4 sm:first:pl-0 sm:last:border-0">
              <span className="pt-1 text-[9px] font-bold tracking-[.18em] text-[#6b927b]">0{index + 1}</span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-[.14em] text-[#f3ebd6] sm:text-[11px]">{value}</p>
                <p className="mt-1 text-[10px] leading-4 text-[#f3ebd6]/55 sm:text-[11px]">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
