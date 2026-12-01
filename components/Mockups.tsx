// Pure-CSS salon website mockups in the same refined style (swap for real screenshots later).
const themes = [
  { name: "URBAN", bg: "#f4f3f1", accent: "#e0905f", dark: "#1b1b1b" },
  { name: "LUMIÈRE", bg: "#fbefec", accent: "#b9506b", dark: "#3a1d2a" },
  { name: "SAGE", bg: "#eef1ea", accent: "#7a9378", dark: "#243026" },
];

export function PhoneMockup({ i = 0, className = "" }: { i?: number; className?: string }) {
  const t = themes[i % themes.length];
  return (
    <div className={`relative mx-auto w-[210px] rounded-[2rem] border-[6px] border-ink bg-white shadow-2xl ${className}`} role="img" aria-label={`Sample salon website design: ${t.name}`}>
      <div className="mx-auto mt-1 h-1.5 w-12 rounded-full bg-ink/80" />
      <div className="m-2 overflow-hidden rounded-[1.4rem]" style={{ background: t.bg, color: t.dark }}>
        <div className="flex items-center justify-between px-3 py-2 text-[8px] font-bold tracking-[.2em]"><span>{t.name}</span><span>☰</span></div>
        <div className="px-3 pb-3 pt-3">
          <p className="font-serif text-[21px] font-semibold leading-6">Glow your face<br />&amp; vitality</p>
          <p className="mt-1 text-[8px] opacity-60">Hair · Skin · Bridal · Nails</p>
          <div className="mt-3 inline-block border px-3 py-1.5 text-[8px] font-bold" style={{ borderColor: t.dark }}>Book now →</div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 px-3 pb-3">
          {[0, 1, 2].map((n) => <div key={n} className="h-14" style={{ background: t.accent, opacity: 0.25 + n * 0.2 }} />)}
        </div>
        <div className="space-y-1.5 px-3 pb-4 text-[8px]">
          {["Facial glow", "Bridal makeup", "Hair color"].map((s, k) => (
            <div key={s} className="flex justify-between bg-white/70 px-2 py-1.5"><span>{s}</span><b style={{ color: t.accent }}>from {1500 + k * 1000}</b></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LaptopMockup({ i = 0 }: { i?: number }) {
  const t = themes[i % themes.length];
  return (
    <div className="mx-auto w-full max-w-[420px]" role="img" aria-label={`Sample salon website design: ${t.name}`}>
      <div className="border-[6px] border-b-0 border-ink" style={{ background: t.bg, color: t.dark }}>
        <div className="flex items-center justify-between px-4 py-2.5 text-[9px] font-bold tracking-[.2em]"><span>{t.name}</span><span className="font-medium tracking-normal opacity-60">About · Services · Book</span></div>
        <div className="grid grid-cols-2 gap-3 px-4 pb-5 pt-3">
          <div><p className="font-serif text-2xl font-semibold leading-7">Affordable,<br />gorgeous beauty</p><div className="mt-3 inline-block border px-3 py-1.5 text-[8px] font-bold" style={{ borderColor: t.dark }}>Learn more ⊕</div></div>
          <div className="grid grid-cols-2 gap-1.5">{[0, 1, 2, 3].map((n) => <div key={n} className="h-12" style={{ background: t.accent, opacity: 0.2 + n * 0.18 }} />)}</div>
        </div>
      </div>
      <div className="h-2.5 bg-ink" />
    </div>
  );
}
