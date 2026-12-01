import { config, whatsappLink } from "@/lib/config";
import { Photo } from "./Photo";
import { PhoneMockup } from "./Mockups";
import { Reveal } from "./Reveal";

export function TopBar() {
  return (
    <header className="paper-texture px-5">
      <div className="container-x grid h-16 grid-cols-[1fr_auto_1fr] items-center text-[13px] font-semibold">
        <nav className="hidden gap-7 md:flex" aria-label="Main">
          <a href="#package">What you get</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a>
        </nav>
        <span className="md:hidden" />
        <a href="#top" className="font-serif text-xl font-bold uppercase tracking-[.3em]">{config.brand}</a>
        <div className="flex justify-end"><a href="#get-started" className="btn btn-round !min-h-9 !px-4 whitespace-nowrap text-xs">Book a Call</a></div>
      </div>
      <div className="container-x"><div className="h-px bg-ink/80" /></div>
    </header>
  );
}

export function Hero() {
  return (
    <section id="top" className="paper-texture relative overflow-hidden px-5 pb-20 pt-10 md:pt-14">
      <div className="container-x grid items-center gap-14 md:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <p className="eyebrow mb-5">Websites for beauty parlors &amp; ladies&apos; salons</p>
          <h1 className="text-[2.7rem] md:text-[3.6rem]">Get a Beautiful Website That Fills Your Appointment Book</h1>
          <p className="mt-5 max-w-md text-muted">A complete, mobile-friendly salon website, ready in {config.deliveryTime}. One flat price, nothing extra to figure out.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#get-started" className="btn btn-solid">Get My Salon Website →</a>
            <a href={whatsappLink()} className="btn" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </div>
          <p className="mt-5 text-xs text-muted">Free 30-min call · No obligation · Ladies-only salons welcome</p>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <div className="relative mx-auto max-w-md">
            <Photo alt="Salon client smiling, hero photo" label="hero.jpg (portrait of a woman, soft light)" className="aspect-[1/1] w-full md:aspect-[5/6]" tone={0} />
            <div className="absolute -bottom-8 -left-4 w-[120px] sm:-left-14 sm:w-[150px]"><PhoneMockup i={0} className="!w-full !rounded-[1.4rem] !border-4" /></div>
            <div className="absolute -right-2 bottom-10 flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white text-center shadow-xl sm:-right-6 sm:h-36 sm:w-36">
              <span className="eyebrow !text-[9px]">Complete website</span>
              <span className="mt-1 font-serif text-xl font-bold leading-tight sm:text-2xl">{config.price}</span>
            </div>
            <div className="absolute -top-4 right-4 hidden max-w-[180px] bg-white/90 p-4 shadow-sm sm:block">
              <span className="font-serif text-4xl leading-none text-accent">&ldquo;</span>
              <p className="-mt-2 text-xs font-semibold leading-snug">Affordable, gorgeous websites made for salons like yours.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
