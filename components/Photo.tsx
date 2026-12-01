import Image from "next/image";
import fs from "node:fs";
import path from "node:path";

const EXTS = ["jpg", "jpeg", "webp", "png", "avif"];

function findImage(name: string): string | null {
  for (const ext of EXTS) {
    if (fs.existsSync(path.join(process.cwd(), "public", "images", `${name}.${ext}`))) return `/images/${name}.${ext}`;
  }
  return null;
}

/**
 * Photo slot. Drop a file named public/images/<name>.jpg (or .webp/.png) and it shows up automatically.
 * Until then a soft placeholder is shown.
 */
export function Photo({ name, alt, className = "", tone = 0 }: { name: string; alt: string; className?: string; tone?: number }) {
  const src = findImage(name);
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" priority={name === "hero"} />
      </div>
    );
  }
  const tones = ["#e9e4de", "#efe7df", "#e4e1dc", "#f0e3da"];
  return (
    <div role="img" aria-label={alt} className={`relative flex items-end overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${tones[tone % 4]}, #f7f5f2)` }}>
      <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/50 blur-2xl" />
      <span className="relative m-3 text-[10px] font-semibold uppercase tracking-[.18em] text-ink/40">TODO photo: public/images/{name}.jpg</span>
    </div>
  );
}
