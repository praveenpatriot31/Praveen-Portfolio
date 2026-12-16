import React, { useRef, useState } from "react";

const REELS = [
  { title: "Graphic Design", discipline: "Visual Design", src: "/videos/showreel.mp4" },
  { title: "Video Editing", discipline: "Editing", src: "/videos/Video_Editor.mp4" },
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
    <section id="showreel" className="relative w-full overflow-hidden border-t border-[#f3ebd6]/10 bg-[#06140d] px-5 py-20 text-[#f3ebd6] sm:px-8 md:px-12 md:py-28 xl:px-20" aria-label="Motion and video work">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-12">
        <header className="flex flex-col justify-between gap-7 border-b border-[#f3ebd6]/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-3xl"><p className="mb-4 text-[10px] font-semibold uppercase tracking-[.26em] text-[#a8b99c]">Motion & Video</p><h2 className="text-4xl font-semibold leading-[.95] tracking-[-.055em] sm:text-5xl md:text-7xl">Design. Motion. <span className="text-[#a8b99c]">Edit.</span></h2></div>
          <p className="max-w-md text-sm leading-7 text-[#f3ebd6]/55">A focused selection of visual design, editing and motion work. Brand identity and VFX projects are presented in their dedicated sections.</p>
        </header>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {REELS.map((reel,index)=>{
            const isPlaying=playing===index, isLoading=loading===index;
            return <article key={reel.title} className="border border-[#f3ebd6]/12 bg-[#07170f] p-3 sm:p-4">
              <div className="mb-4 flex items-center justify-between px-1"><div><h3 className="text-base font-semibold text-[#f3ebd6] md:text-lg">{reel.title}</h3><p className="mt-1 text-[10px] uppercase tracking-[.18em] text-[#f3ebd6]/40">{reel.discipline}</p></div><span className="text-xs text-[#a8b99c]">0{index+1}</span></div>
              <div className="relative aspect-video overflow-hidden bg-black">
                <video ref={el=>{refs.current[index]=el;}} src={reel.src} className="h-full w-full object-cover" muted loop playsInline preload="metadata" controls={isPlaying} onPlaying={()=>{setPlaying(index);setLoading(null);setPlayError(null);}} onError={()=>{setLoading(null);setPlaying(null);setPlayError(index);}} aria-label={`${reel.title} reel`} />
                {!isPlaying&&<button type="button" onClick={()=>handlePlay(index)} disabled={loading!==null} aria-label={isLoading?"Loading "+reel.title+" reel":"Play "+reel.title+" reel"} aria-busy={isLoading} className="absolute inset-0 z-10 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a8b99c] focus-visible:ring-inset disabled:cursor-wait"><span className="flex min-h-14 min-w-14 items-center justify-center rounded-full border border-[#f3ebd6]/45 bg-[radial-gradient(ellipse_at_75%_12%,rgba(168,185,156,.22),transparent_34%),linear-gradient(140deg,#02110c,#0b2418_55%,#02110c)]/75 text-[#f3ebd6] shadow-xl backdrop-blur transition-transform duration-500 hover:scale-105">{isLoading?<span className="h-5 w-5 animate-spin rounded-full border-2 border-[#f3ebd6]/25 border-t-[#f3ebd6]"/>:<svg className="ml-1 h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>}</span></button>}
              </div>
              <p className="px-1 pt-3 text-xs leading-5 text-[#f3ebd6]/45" aria-live="polite">{playError===index?"Video could not start. Check your connection and click to retry.":isLoading?"Loading video…":"Select to play · Controls appear during playback"}</p>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}
