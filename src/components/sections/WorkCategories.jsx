import React from "react";

const GROUPS = [
  { id: "branding", number: "01", title: "Branding & Identity", intro: "Identity systems, brand communication and visual applications.", items: [["PAINT-O PAINTS","Visual identity, colour system and brand applications"],["MANI Group","Corporate identity and brand communication"],["Cinematrix","Creative studio identity and digital presence"],["WHOOSH Singapore","Digital and visual communication"],["Logo & Identity Studies","Selected logo explorations and identity work"]] },
  { id: "social-campaigns", number: "02", title: "Social Media Campaigns", intro: "Campaign-led creative for social platforms, awareness and editorial communication.", items: [["Kannada Rajyotsava","Regional and cultural campaign creative"],["World Children’s Day","Awareness and educational communication"],["Human Rights Day","Social awareness creative"],["Forbes Leadership","Leadership-focused social content"],["Batman vs Zombies","Entertainment and motion-led promotion"]] },
  { id: "ad-design", number: "03", title: "Advertising & Ad Design", intro: "Promotional creative and product-led communication for digital campaigns.", items: [["A2Z POS","B2B product campaign and feature communication"],["Sacumen AI Entrepreneurs","Startup challenge and event campaign creative"],["Eye Care Campaign","Healthcare awareness and informational creative"],["Javik Karnataka","Product-focused storytelling for honey and jaggery"]] },
  { id: "packaging", number: "04", title: "Packaging Design", intro: "Packaging layouts, product presentation and print-ready artwork.", items: [["Nutri Organics — A2 Desi Gir Cow Ghee","Wrap label design with front, back and side panels, nutrition information and premium red-and-gold branding."],["Malvi Marshmallows","Pastel pouch packaging and illustrated product-world presentation."],["Fiavini — Vegan Gummy Cubes","Black-and-red stand-up pouch concept with flavour-led product presentation."],["Coffee Packaging & Identity","Coffee-themed graphic system and label/packaging direction."],["Best Pizza","Pizza box artwork, dieline layout and assembled packaging mockup."],["Wilson Carton Packaging","Carton artwork, dieline presentation and 3D pack mockups."]] },
  { id: "video-motion", number: "05", title: "Video & Motion", intro: "Short-form campaign films, brand storytelling and location-led promotional edits.", items: [["Jaivik Karnataka — Nature & Freshness","Short-form visual story featuring Bengaluru greenery, local places and a nature-led campaign identity.","/videos/Nature_freshness.mp4"],["Jaivik Mall — Lalbagh","Location-led promotional film featuring the organic produce store, fresh produce and customer experience.","/videos/jaivik-mall.mp4"],["Jaivik Sante","Short-form film around the Jaivik Karnataka organic farmers market, stalls and shoppers.","/videos/jaivik-sante.mp4"]] },
];

function CampaignArtwork({ name, groupId, index }) {
  const artwork = {
    branding: ["#183d2b","#31533e","#0e2b20"],
    "social-campaigns": ["#1a422f","#263b31","#415b48"],
    "ad-design": ["#244633","#10271d","#526a54"],
    packaging: ["#334b3a","#172b21","#71836c"],
  };
  const tone = (artwork[groupId] || artwork.branding)[index % 3];
  const short = name.replace(/ — /g," / ").split(/\s+/).slice(0,4).join(" ");
  return (
    <div className="relative mb-5 flex aspect-[5/3] w-full items-end overflow-hidden rounded-[3px] border border-[#a8b99c]/20 p-5 sm:p-7" style={{background: `radial-gradient(ellipse at 78% 18%, rgba(168,185,156,.3), transparent 34%), linear-gradient(135deg, ${tone}, #06140d 85%)`}} role="img" aria-label={`Typographic index artwork for ${name}`}>
      <div aria-hidden="true" className="absolute -right-10 -top-12 h-48 w-48 rounded-full border border-[#f3ebd6]/20 sm:h-64 sm:w-64" />
      <div aria-hidden="true" className="absolute right-7 top-7 h-28 w-28 rounded-full border border-[#a8b99c]/30 sm:right-10 sm:top-10 sm:h-40 sm:w-40" />
      <div className="relative z-10">
        <p className="mb-3 text-[9px] font-semibold uppercase tracking-[.24em] text-[#f3ebd6]/55">Selected work / {String(index+1).padStart(2,"0")}</p>
        <p className="max-w-full break-words text-2xl font-semibold uppercase leading-[.9] tracking-[-.06em] text-[#f3ebd6] sm:text-3xl lg:text-4xl">{short}</p>
      </div>
    </div>
  );
}

function CategorySection({ group }) {
  return (
    <section id={group.id} className="scroll-mt-24 border-t border-[#f3ebd6]/10 py-14 sm:py-20" aria-labelledby={`${group.id}-title`}>
      <header className="mb-8 grid gap-4 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="mb-3 font-mono text-[10px] tracking-[.22em] text-[#a8b99c]">{group.number} / WORK CATEGORY</p>
          <h3 id={`${group.id}-title`} className="text-3xl font-semibold leading-[.98] tracking-[-.05em] sm:text-4xl lg:text-5xl">{group.title}</h3>
        </div>
        <p className="max-w-lg text-sm leading-6 text-[#f3ebd6]/55 md:col-span-4 md:justify-self-end">{group.intro}</p>
      </header>
      <div className={group.id === "video-motion" ? "grid gap-4 lg:grid-cols-2" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
        {group.items.map(([name,description,videoSrc],index) => (
          <article key={name} id={name === "Cinematrix" ? "cinematrix" : undefined} className="group flex min-w-0 flex-col border border-[#f3ebd6]/10 bg-[#07170f] p-3 transition-colors duration-500 hover:border-[#a8b99c]/45">
            {videoSrc ? (
              <div className="mb-5 aspect-video overflow-hidden bg-black">
                <video width="1920" height="1080" className="h-full w-full object-cover" controls preload="none" playsInline aria-label={`${name} portfolio video`}><source src={videoSrc} type="video/mp4" />Your browser does not support HTML video.</video>
              </div>
            ) : <CampaignArtwork name={name} groupId={group.id} index={index} />}
            <div className="mt-auto flex items-start justify-between gap-4 border-t border-[#f3ebd6]/10 pt-4">
              <div><h4 className="text-sm font-semibold text-[#f3ebd6] sm:text-base">{name}</h4><p className="mt-2 text-xs leading-5 text-[#f3ebd6]/50">{description}</p></div>
              <span className="shrink-0 text-xs text-[#a8b99c]" aria-hidden="true">↗</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function WorkCategories() {
  return (
    <section id="work-categories" className="bg-[radial-gradient(ellipse_at_90%_8%,rgba(168,185,156,.16),transparent_32%),linear-gradient(145deg,#02110c,#0b2418_58%,#02110c)] px-5 py-20 text-[#f3ebd6] sm:px-8 md:px-12 lg:px-16 xl:px-20" aria-labelledby="work-categories-title">
      <div className="mx-auto max-w-[1440px]">
        <header className="mb-10 border-b border-[#f3ebd6]/15 pb-8">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[.26em] text-[#a8b99c]">Browse by discipline</p>
          <h2 id="work-categories-title" className="text-4xl font-semibold leading-[.95] tracking-[-.055em] sm:text-5xl lg:text-6xl">Selected work, by discipline.</h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-[#f3ebd6]/55">A broader look at brand identity, campaigns, advertising, packaging and motion work.</p>
        </header>
        <nav aria-label="Portfolio categories" className="mb-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {GROUPS.map(group => <a key={group.id} href={`#${group.id}`} className="group flex min-h-[88px] flex-col justify-between border border-[#f3ebd6]/12 bg-[#07170f] p-4 transition-colors hover:border-[#a8b99c]/60"><span className="font-mono text-[10px] tracking-[.18em] text-[#a8b99c]">{group.number}</span><span className="text-sm font-medium leading-5 text-[#f3ebd6]">{group.title}<span className="ml-2 text-[#a8b99c] transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span></span></a>)}
        </nav>
        {GROUPS.map(group => <CategorySection key={group.id} group={group} />)}
      </div>
    </section>
  );
}
