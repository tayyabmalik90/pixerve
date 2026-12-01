import Image from "next/image";

/**
 * Photo slot. Drop a real image at public/images/<name> and pass src="/images/<name>".
 * Without a src it renders a soft placeholder so the layout is visible.
 */
export function Photo({ src, alt, label, className = "", tone = 0 }: { src?: string; alt: string; label?: string; className?: string; tone?: number }) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
    );
  }
  const tones = ["#e9e4de", "#efe7df", "#e4e1dc", "#f0e3da"];
  return (
    <div role="img" aria-label={alt} className={`relative flex items-end overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${tones[tone % 4]}, #f7f5f2)` }}>
      <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/50 blur-2xl" />
      {label && <span className="relative m-3 text-[10px] font-semibold uppercase tracking-[.18em] text-ink/40">TODO photo: {label}</span>}
    </div>
  );
}
