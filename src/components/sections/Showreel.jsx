import React, { useRef, useState } from "react";

const REELS = [
  { title: "Graphic Design", discipline: "Visual Design", src: "/videos/showreel.mp4", number: "01" },
  { title: "Video Editing", discipline: "Cutting · Color · Final Edit", src: "/videos/Video_Editor.mp4", number: "02" },
];

export default function Showreel() {
  const [playing,setPlaying]=useState(null);
  const [loading,setLoading]=useState(null);
  const [playError,setPlayError]=useState(null);
  const refs=useRef([]);

  const handlePlay=async index=>{
    const video=refs.current[index];
    if(!video||loading!==null)return;
    refs.current.forEach((other,i)=>{if(other&&i!==index)other.pause();});
    setPlayError(null);setLoading(index);
    try{await video.play();setPlaying(index);}catch{setPlaying(null);setPlayError(index);}finally{setLoading(null);}
  };

  return (
    <section id="showreel" className="relative w-full overflow-hidden border-t border-[#a8b99c]/15 bg-[radial-gradient(ellipse_at_50%_-20%,rgba(26,66,47,.55),transparent_58%),linear-gradient(145deg,#02110c_0%,#062016_52%,#02110c_100%)] px-5 py-20 text-[#f3ebd6] sm:px-8 md:px-12 md:py-24 xl:px-20" aria-label="Motion and video work">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.13] [background-image:linear-gradient(rgba(168,185,156,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(168,185,156,.13)_1px,transparent_1px)] [background-size:88px_88px]"/>
      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col">
        <header className="mb-8 grid gap-6 border-b border-[#a8b99c]/25 pb-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="mb-4 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.26em] text-[#a8b99c]"><span className="h-px w-7 bg-[#a8b99c]/70"/>Motion & Video<span className="h-px w-7 bg-[#a8b99c]/70"/></p>
            <h2 className="text-4xl font-semibold leading-[.98] tracking-[-.055em] sm:text-5xl lg:text-7xl">Design. Motion. <span className="text-[#a8b99c]">Edit.</span></h2>
          </div>
          <p className="border-l border-[#a8b99c]/35 pl-6 text-sm leading-7 text-[#f3ebd6]/75 md:col-span-5 md:justify-self-end md:text-base">A focused selection of visual design, editing and motion work.<br/>Brand identity and VFX projects are presented in their dedicated sections.</p>
        </header>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {REELS.map((reel,index)=>{
            const isPlaying=playing===index, isLoading=loading===index;
            return <article key={reel.title} className="group border border-[#a8b99c]/25 bg-[#03170f]/55 p-3 transition-colors duration-500 hover:border-[#a8b99c]/55 sm:p-4">
              <div className="mb-4 flex items-start justify-between px-1">
                <div><h3 className="text-xl font-semibold tracking-[-.025em] text-[#f3ebd6] md:text-2xl">{reel.title}</h3><p className="mt-2 text-[10px] uppercase tracking-[.19em] text-[#a8b99c]">{reel.discipline}</p></div>
                <span className="pt-1 font-serif text-lg text-[#f3ebd6]/80">{reel.number}</span>
              </div>
              <div className="relative aspect-video overflow-hidden border border-[#a8b99c]/10 bg-[#010905]">
                <video ref={el=>{refs.current[index]=el;}} src={reel.src} className="h-full w-full object-cover" muted loop playsInline preload="metadata" controls={isPlaying} onPlaying={()=>{setPlaying(index);setLoading(null);setPlayError(null);}} onError={()=>{setLoading(null);setPlaying(null);setPlayError(index);}} aria-label={`${reel.title} reel`} />
                {!isPlaying&&<button type="button" onClick={()=>handlePlay(index)} disabled={loading!==null} aria-label={isLoading?"Loading "+reel.title+" reel":"Play "+reel.title+" reel"} aria-busy={isLoading} className="absolute inset-0 z-10 flex items-center justify-center bg-[linear-gradient(180deg,rgba(2,17,12,.04),rgba(2,17,12,.2))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8b99c] focus-visible:ring-inset disabled:cursor-wait"><span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#f3ebd6]/80 bg-[#02110c]/35 text-[#f3ebd6] shadow-xl backdrop-blur-sm transition-all duration-500 group-hover:scale-105 group-hover:border-[#f3ebd6]">{isLoading?<span className="h-5 w-5 animate-spin rounded-full border-2 border-[#f3ebd6]/25 border-t-[#f3ebd6]"/>:<svg className="ml-1 h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>}</span></button>}
              </div>
              <div className="flex items-center justify-between gap-4 px-1 pt-4">
                <p className="text-xs leading-5 text-[#f3ebd6]/70" aria-live="polite">{playError===index?"Video could not start. Check your connection and click to retry.":isLoading?"Loading video…":"Select to play. Controls appear during playback."}</p>
                <span aria-hidden="true" className="shrink-0 text-2xl leading-none text-[#f3ebd6]/80 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">↗</span>
              </div>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
