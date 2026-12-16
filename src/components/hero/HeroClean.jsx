import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";

const focusAreas = [
  ["01", "Art Direction", "Visual systems & campaign direction"],
  ["02", "OTT & Film", "Platform identity & film promotions"],
  ["03", "Motion", "Animation, edits & promotional AV"],
  ["04", "VFX + AI", "Compositing & assisted workflows"],
];

const credentials = [
  ["OTT BRANDING", "Platform campaigns & visual communication"],
  ["FILM AWARDS", "Event identity & promotional creative"],
  ["8 MOVIE CAMPAIGNS", "Digital promotions & motion assets"],
];

function PanelLabel({ children }) {
  return <span className="text-[9px] font-semibold uppercase tracking-[.25em] text-[#f3ebd6]/55 sm:text-[10px]">{children}</span>;
}

export default function HeroClean() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden bg-[#02110c] px-4 py-4 text-[#f3ebd6] sm:px-6 sm:py-6 lg:px-10">
      <div className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(26,66,47,.42),transparent_55%),linear-gradient(180deg,#02110c_0%,#061a12_55%,#02110c_100%)]" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-4 sm:gap-5">
        <header className="flex items-center justify-between border-b border-[#f3ebd6]/15 px-1 pb-4 sm:pb-5">
          <a href="#top" className="text-xs font-bold tracking-[.28em]">PRAVEEN<span className="text-[#a8b99c]">.</span></a>
          <nav className="hidden items-center gap-7 text-[10px] font-semibold uppercase tracking-[.2em] text-[#f3ebd6]/60 md:flex" aria-label="Primary navigation">
            <a href="#work" className="hover:text-[#f3ebd6]">Work</a>
            <a href="#social-campaigns-title" className="hover:text-[#f3ebd6]">Campaigns</a>
            <a href="#branding" className="hover:text-[#f3ebd6]">Identity</a>
            <a href="#experience" className="hover:text-[#f3ebd6]">Experience</a>
            <a href="#contact" className="hover:text-[#f3ebd6]">Contact</a>
          </nav>
          <a href="#contact" className="rounded-full border border-[#f3ebd6]/20 px-3 py-2 text-[9px] font-bold uppercase tracking-[.16em] hover:border-[#f3ebd6]/50 sm:px-4">Available for work</a>
        </header>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .75, ease: [0.16, 1, .3, 1] }}
          className="relative grid min-h-[560px] overflow-hidden border border-[#f3ebd6]/10 bg-[#030d09] lg:min-h-[620px] lg:grid-cols-[1.05fr_.95fr]"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_46%,rgba(63,112,79,.32),transparent_38%),linear-gradient(115deg,rgba(2,17,12,.98),rgba(5,30,20,.74))]" />
          <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 lg:p-14">
            <div className="flex items-center justify-between">
              <PanelLabel>Art Direction / Visual Design / Motion</PanelLabel>
              <PanelLabel>Portfolio · 2026</PanelLabel>
            </div>
            <div className="py-12 lg:py-16">
              <p className="mb-5 text-xs font-medium uppercase tracking-[.24em] text-[#f3ebd6]/60">PRAVEEN S. — ART DIRECTOR</p>
              <h1 className="max-w-4xl text-[clamp(3.5rem,10vw,8.6rem)] font-black leading-[.82] tracking-[-.075em]">
                I MAKE<br /><span className="text-[#a8b99c]">VISUALS</span><br />THAT MOVE.
              </h1>
              <p className="mt-7 max-w-lg text-sm leading-6 text-[#f3ebd6]/70 sm:text-base sm:leading-7">
                Art Director and Creative Visual Designer at AVR CINEMAX. I lead visual communication for the OTT platform, AVR CINEMAX FILM AWARDS 2027 and eight movie digital-promotion campaigns — from campaign design to motion and video.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#work" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-[#f3ebd6] px-5 py-3 text-[10px] font-bold tracking-[.15em] text-[#02110c] transition hover:-translate-y-0.5">VIEW SELECTED WORK <ArrowUpRight size={15} /></a>
                <a href="https://d2ol7oe51mr4n9.cloudfront.net/user_37s6zTAV81uzkNV1i8wZc5DcnsQ/52dcb535-03b1-43fe-b536-5d4be7682118.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 rounded-full border border-[#f3ebd6]/25 px-5 py-3 text-[10px] font-bold tracking-[.15em] transition hover:border-[#f3ebd6]/60"><Download size={14} /> DOWNLOAD CV</a>
              </div>
            </div>
            <PanelLabel>Bengaluru, India · Open to APAC Opportunities</PanelLabel>
          </div>

          <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden border-t border-[#f3ebd6]/10 lg:min-h-0 lg:border-l lg:border-t-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_52%,rgba(104,145,112,.3),transparent_52%)]" />
            <div className="absolute h-[68%] w-[68%] rotate-[-13deg] border border-[#f3ebd6]/15 bg-gradient-to-br from-[#315a43]/75 via-[#102b1d]/85 to-[#030d09] shadow-[0_35px_100px_rgba(0,0,0,.55)]" />
            <div className="absolute h-[58%] w-[58%] rotate-[10deg] border border-[#dce6d3]/20 bg-gradient-to-br from-[#a8b99c]/35 via-[#1a422f]/70 to-[#07160f] shadow-[0_25px_70px_rgba(0,0,0,.55)] backdrop-blur-sm" />
            <div className="absolute h-[48%] w-[48%] rotate-[-5deg] border border-[#f3ebd6]/20 bg-gradient-to-br from-[#d8dfc9]/20 via-[#254632]/70 to-[#06120c] shadow-[0_20px_60px_rgba(0,0,0,.6)]" />
            <div className="relative z-10 w-[78%] max-w-[390px] border border-[#f3ebd6]/20 bg-[#06150e]/80 p-5 shadow-2xl backdrop-blur-md sm:p-7">
              <div className="flex items-center justify-between border-b border-[#f3ebd6]/15 pb-4">
                <PanelLabel>Creative focus</PanelLabel>
                <span className="flex items-center gap-2 text-[9px] uppercase tracking-[.18em] text-[#c8d4c0]/70"><span className="h-1.5 w-1.5 rounded-full bg-[#a8b99c]" /> Active</span>
              </div>
              <div className="grid grid-cols-2">
                {focusAreas.map(([number, title, description]) => (
                  <div key={number} className="min-h-[112px] border-b border-r border-[#f3ebd6]/10 py-4 pr-3 last:border-r-0 [&:nth-child(2n)]:border-r-0 [&:nth-child(2n)]:pl-4">
                    <p className="text-[9px] tracking-[.2em] text-[#a8b99c]">{number}</p>
                    <h2 className="mt-3 text-sm font-semibold sm:text-base">{title}</h2>
                    <p className="mt-1 text-[10px] leading-4 text-[#f3ebd6]/55">{description}</p>
                  </div>
                ))}
              </div>
              <p className="pt-4 text-[9px] uppercase tracking-[.17em] text-[#f3ebd6]/45">OTT × Film Awards × Movie Campaigns</p>
            </div>
            <div className="absolute bottom-5 right-5 hidden border border-[#f3ebd6]/15 bg-[#02110c]/75 px-4 py-3 backdrop-blur sm:block">
              <PanelLabel>Visual systems · Moving images</PanelLabel>
            </div>
          </div>
        </motion.div>

        <div className="grid overflow-hidden border border-[#f3ebd6]/10 bg-[#07170f] sm:grid-cols-3">
          {credentials.map(([value, label], index) => (
            <div key={value} className="flex min-h-[110px] items-start gap-4 border-b border-[#f3ebd6]/10 p-5 last:border-0 sm:border-b-0 sm:border-r sm:p-7 sm:last:border-r-0">
              <span className="pt-1 text-[10px] tracking-[.2em] text-[#a8b99c]">0{index + 1}</span>
              <div><p className="text-[10px] font-bold tracking-[.16em]">{value}</p><p className="mt-2 text-xs leading-5 text-[#f3ebd6]/55">{label}</p></div>
            </div>
          ))}
        </div>

        <div className="relative overflow-hidden border border-[#f3ebd6]/10 bg-[radial-gradient(ellipse_at_50%_110%,rgba(58,105,72,.42),transparent_60%),#030d09] px-6 py-16 text-center sm:px-10 sm:py-24">
          <PanelLabel>Creative direction · Design · Production</PanelLabel>
          <p className="mx-auto mt-5 max-w-4xl text-[clamp(2rem,5.5vw,5rem)] font-medium leading-[.98] tracking-[-.055em]">
            Visual experiences built with <span className="text-[#a8b99c]">clarity, craft</span> and intent.
          </p>
        </div>
      </div>
    </section>
  );
}
