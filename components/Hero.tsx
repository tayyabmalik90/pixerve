import { config, whatsappLink } from "@/lib/config";
import { PhoneMockup } from "./Mockups";
import { Reveal } from "./Reveal";

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-rose/20 bg-cream/90 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between px-4">
        <a href="#top" className="font-serif text-2xl font-bold tracking-tight">{config.brand}<span className="text-rosedeep">.</span></a>
        <a href="#get-started" className="btn-primary !min-h-10 !px-5 text-sm">Book Free Call</a>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-16 pt-12 md:pt-20">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blush blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      <div className="container-x relative grid items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="mb-4 inline-block rounded-full bg-blush px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-rosedeep">For beauty parlors &amp; ladies&apos; salons</p>
          <h1 className="text-[2.6rem] font-bold leading-[1.05] md:text-6xl">Get a beautiful website that fills your <span className="italic text-rosedeep">appointment book</span></h1>
          <p className="mt-5 max-w-lg text-lg text-plum/80">A complete, mobile-friendly website for your salon, ready in {config.deliveryTime}. One flat price. Nothing extra to figure out.</p>
          <div className="mt-6 inline-flex items-baseline gap-3 rounded-2xl border border-gold/50 bg-white px-5 py-3 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-wider text-plum/60">Complete website</span>
            <span className="font-serif text-3xl font-bold text-rosedeep">{config.price}</span>
          </div>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="#get-started" className="btn-primary">Get My Salon Website →</a>
            <a href={whatsappLink()} className="btn-ghost" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
          <p className="mt-4 text-sm text-plum/60">Free 30-min call · No obligation · Ladies-only salons welcome</p>
        </Reveal>
        <Reveal delay={0.15} className="relative flex justify-center">
          <div className="relative">
            <PhoneMockup i={0} className="rotate-[-4deg]" />
            <PhoneMockup i={1} className="absolute -right-24 top-16 hidden w-[180px] rotate-[6deg] opacity-95 sm:block" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
