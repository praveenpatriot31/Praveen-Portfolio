import { motion, useReducedMotion } from "framer-motion";

const links=[{title:"Home",href:"#top"},{title:"Selected Work",href:"#work"},{title:"Experience",href:"#experience"},{title:"Contact",href:"#contact"}];
const contact=[{title:"Email",href:"mailto:praveenpatriot31@gmail.com"},{title:"Phone",href:"tel:+919663227511"}];

export default function Footer() {
  const reduce=useReducedMotion();
  return (
    <footer className="relative overflow-hidden border-t border-[#f3ebd6]/10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(168,185,156,.2),transparent_40%),linear-gradient(145deg,#02110c,#0b2418_60%,#02110c)] text-[#f3ebd6]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[#1a422f]/35 blur-[130px]" aria-hidden="true"/>
      <div className="relative mx-auto flex max-w-7xl flex-col gap-12 px-5 py-16 sm:px-8 md:px-12 lg:flex-row lg:justify-between lg:gap-16 lg:px-16">
        <div className="max-w-md">
          <motion.h2 initial={reduce?false:{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.5}} transition={{duration:.7,ease:[.22,1,.36,1]}} className="text-4xl font-semibold tracking-[-.055em]">PRAVEEN S.</motion.h2>
          <p className="mt-5 text-sm leading-7 text-[#f3ebd6]/50">Art Director & Creative Visual Designer. Design / Motion / VFX / Visual storytelling.</p>
        </div>
        <div><h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#a8b99c]">Explore</h3><div className="space-y-3">{links.map(link=><a key={link.title} href={link.href} className="block text-sm text-[#f3ebd6]/55 transition-colors hover:text-[#f3ebd6]">{link.title}</a>)}</div></div>
        <div><h3 className="mb-5 text-[10px] font-semibold uppercase tracking-[.22em] text-[#a8b99c]">Connect</h3><div className="space-y-3">{contact.map(item=><a key={item.title} href={item.href} className="block text-sm text-[#f3ebd6]/55 transition-colors hover:text-[#f3ebd6]">{item.title}</a>)}</div></div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-[#f3ebd6]/10 px-5 py-6 text-xs text-[#f3ebd6]/35 sm:px-8 md:px-12 lg:px-16"><div className="flex flex-col justify-between gap-3 sm:flex-row"><p>© {new Date().getFullYear()} Praveen S. All rights reserved.</p><p>Designed with intent · Built with care.</p></div></div>
    </footer>
  );
}
