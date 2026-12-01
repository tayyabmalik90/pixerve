// Pure-CSS salon website mockups (swap for real screenshots later).
const themes = [
  { name: "Rosé Luxe", bg: "#fdeef0", accent: "#b84a66", dark: "#3d1f35" },
  { name: "Gold Noir", bg: "#1f1a1c", accent: "#c9a063", dark: "#f6e9d4" },
  { name: "Sage Calm", bg: "#eef3ec", accent: "#6f8f72", dark: "#26352a" },
];

export function PhoneMockup({ i = 0, className = "" }: { i?: number; className?: string }) {
  const t = themes[i % themes.length];
  return (
    <div className={`relative mx-auto w-[220px] rounded-[2.2rem] border-[7px] border-plum bg-white p-0 shadow-2xl ${className}`} role="img" aria-label={`Sample salon website design: ${t.name}`}>
      <div className="mx-auto mt-1 h-1.5 w-14 rounded-full bg-plum/80" />
      <div className="m-2 overflow-hidden rounded-[1.5rem]" style={{ background: t.bg, color: t.dark }}>
        <div className="flex items-center justify-between px-3 py-2 text-[8px] font-semibold"><span style={{ color: t.accent }}>✿ {t.name}</span><span>☰</span></div>
        <div className="px-3 pb-3 pt-4">
          <p className="font-serif text-[22px] leading-6">Where beauty<br />meets you</p>
          <p className="mt-1 text-[8px] opacity-70">Hair · Skin · Bridal · Nails</p>
          <div className="mt-3 inline-block rounded-full px-3 py-1.5 text-[8px] font-bold text-white" style={{ background: t.accent }}>Book Appointment</div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 px-3 pb-3">
          {[0, 1, 2].map((n) => <div key={n} className="h-14 rounded-lg" style={{ background: t.accent, opacity: 0.25 + n * 0.2 }} />)}
        </div>
        <div className="space-y-1.5 px-3 pb-4 text-[8px]">
          {["Facial glow", "Bridal makeup", "Hair color"].map((s, k) => (
            <div key={s} className="flex justify-between rounded-md bg-white/60 px-2 py-1.5"><span>{s}</span><b style={{ color: t.accent }}>from {1500 + k * 1000}</b></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function LaptopMockup({ i = 0 }: { i?: number }) {
  const t = themes[i % themes.length];
  return (
    <div className="mx-auto w-full max-w-[320px]" role="img" aria-label={`Sample salon website design: ${t.name}`}>
      <div className="rounded-t-xl border-[6px] border-plum" style={{ background: t.bg, color: t.dark }}>
        <div className="flex items-center justify-between px-3 py-2 text-[9px] font-semibold"><span style={{ color: t.accent }}>✿ {t.name}</span><span className="opacity-60">Services · Gallery · Book</span></div>
        <div className="grid grid-cols-2 gap-2 px-3 pb-4 pt-2">
          <div><p className="font-serif text-xl leading-6">Glow with<br />confidence</p><div className="mt-2 inline-block rounded-full px-3 py-1 text-[8px] font-bold text-white" style={{ background: t.accent }}>Book now</div></div>
          <div className="grid grid-cols-2 gap-1.5">{[0, 1, 2, 3].map((n) => <div key={n} className="h-10 rounded-md" style={{ background: t.accent, opacity: 0.2 + n * 0.18 }} />)}</div>
        </div>
      </div>
      <div className="h-2 rounded-b-xl bg-plum/80" />
    </div>
  );
}
