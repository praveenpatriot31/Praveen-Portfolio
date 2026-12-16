import React from "react";
import { ArrowUpRight } from "lucide-react";

const CV_PATH = "https://d2ol7oe51mr4n9.cloudfront.net/user_37s6zTAV81uzkNV1i8wZc5DcnsQ/52dcb535-03b1-43fe-b536-5d4be7682118.pdf";

export default function ContactChannels() {
  return (
    <section id="contact" className="w-full border-b border-[#f3ebd6]/10 bg-[radial-gradient(ellipse_at_72%_18%,rgba(168,185,156,.28),transparent_35%),radial-gradient(ellipse_at_10%_100%,rgba(26,66,47,.7),transparent_40%),linear-gradient(135deg,#02110c,#0b2418_58%,#02110c)] px-5 py-20 text-[#f3ebd6] sm:px-8 md:px-12 lg:px-20 lg:py-32" aria-labelledby="contact-title">
      <div className="mx-auto max-w-[1400px]">
        <header className="mb-12"><p className="text-[10px] font-semibold uppercase tracking-[.26em] text-[#a8b99c]">Contact / New work</p></header>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[.2em] text-[#f3ebd6]/45">Available for selected opportunities</p>
            <h2 id="contact-title" className="max-w-5xl text-5xl font-semibold leading-[.88] tracking-[-.065em] sm:text-6xl lg:text-8xl">Have a good<br /><span className="text-[#a8b99c]">one in mind?</span></h2>
            <p className="mt-7 max-w-2xl text-sm leading-7 text-[#f3ebd6]/55 sm:text-base">For creative direction, brand communication, motion, video and post-production collaborations — let's start a conversation.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="mailto:praveenpatriot31@gmail.com" className="inline-flex min-h-12 items-center gap-3 bg-[#f3ebd6] px-6 py-3 text-sm font-semibold text-[#02110c] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#a8b99c]">Start a conversation <ArrowUpRight size={16}/></a>
              <a href={CV_PATH} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-3 border border-[#f3ebd6]/20 px-6 py-3 text-sm font-semibold text-[#f3ebd6] transition-colors hover:border-[#a8b99c]/60">View CV <ArrowUpRight size={16}/></a>
            </div>
          </div>
          <aside className="grid gap-7 border-t border-[#f3ebd6]/15 pt-7 lg:col-span-4">
            <div><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#f3ebd6]/35">Email</p><a href="mailto:praveenpatriot31@gmail.com" className="mt-2 block break-all text-base text-[#f3ebd6] transition-colors hover:text-[#a8b99c]">praveenpatriot31@gmail.com</a></div>
            <div><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#f3ebd6]/35">Phone</p><a href="tel:+919663227511" className="mt-2 block text-base text-[#f3ebd6] transition-colors hover:text-[#a8b99c]">+91 96632 27511</a></div>
            <div><p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#f3ebd6]/35">Location</p><p className="mt-2 text-base text-[#f3ebd6]">Bengaluru, India</p><p className="mt-1 text-sm text-[#f3ebd6]/45">Open to remote and relocation opportunities.</p></div>
            <div className="flex flex-wrap gap-5 border-t border-[#f3ebd6]/10 pt-5 text-sm text-[#f3ebd6]/65"><a href="https://www.linkedin.com/in/praveen-s-999491241" target="_blank" rel="noreferrer" className="hover:text-[#a8b99c]">LinkedIn ↗</a><a href="https://www.behance.net/praveenpatriot" target="_blank" rel="noreferrer" className="hover:text-[#a8b99c]">Behance ↗</a></div>
          </aside>
        </div>
      </div>
    </section>
  );
}
