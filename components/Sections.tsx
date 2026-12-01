import { config, faqs, included } from "@/lib/config";
import { Reveal } from "./Reveal";
import { Photo } from "./Photo";
import { LaptopMockup, PhoneMockup } from "./Mockups";

const Head = ({ eyebrow, children, center = false, light = false }: { eyebrow: string; children: React.ReactNode; center?: boolean; light?: boolean }) => (
  <div className={center ? "text-center" : ""}>
    <p className="eyebrow mb-3">{eyebrow}</p>
    <h2 className={`text-[2rem] md:text-[2.6rem] ${light ? "text-white" : ""}`}>{children}</h2>
  </div>
);

export function Problem() {
  const pains = [
    ["01", "Clients only find you through Instagram DMs", "Prices, timings and availability get lost in chats."],
    ["02", "No way to book at midnight", "Clients decide at night. If they can't book, they go elsewhere."],
    ["03", "You look less professional than competitors", "The salon down the road has a website. Clients notice."],
    ["04", "\"Salon near me\" doesn't show you", "Without a website, Google has little to show for your salon."],
  ];
  return (
    <section className="section">
      <div className="container-x">
        <Reveal><Head eyebrow="Sound familiar?" center>Your work is beautiful.<br />Your online presence should be too.</Head></Reveal>
        <div className="mt-12 grid gap-px bg-line sm:grid-cols-2">
          {pains.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.06} className="bg-white p-8">
              <span className="font-serif text-3xl text-accent">{n}</span>
              <h3 className="mt-3 text-xl">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal><p className="mx-auto mt-12 max-w-xl text-center font-serif text-2xl italic">A proper website fixes all four. Here&apos;s what you get.</p></Reveal>
      </div>
    </section>
  );
}

export function Package() {
  return (
    <section id="package" className="section bg-paper">
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <Reveal className="relative">
          <Photo name="services" alt="Salon treatment in progress" className="aspect-[4/5] w-full max-w-sm" tone={1} />
          <div className="absolute -bottom-6 right-0 w-[56%]"><LaptopMockup i={0} /></div>
        </Reveal>
        <Reveal delay={0.1}>
          <Head eyebrow="What you get">Everything your salon needs online, in one package</Head>
          <ul className="mt-8 space-y-3">
            {included.map((x) => (
              <li key={x} className="flex gap-3 border-b border-line pb-3 text-[15px]"><span className="text-accent">✓</span><span>{x}</span></li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container-x">
        <Reveal><Head eyebrow="Pricing" center>One package. One price.</Head></Reveal>
        <Reveal delay={0.1} className="mx-auto mt-12 grid max-w-4xl items-stretch bg-white shadow-[0_20px_60px_-25px_rgba(0,0,0,.25)] md:grid-cols-[1fr_1.1fr]">
          <Photo name="package" alt="Beauty treatment close-up" className="min-h-64" tone={3} />
          <div className="p-8 md:p-10">
            <p className="eyebrow">Services</p>
            <h3 className="mt-2 text-3xl">Complete Salon Website</h3>
            <p className="mt-4 font-serif text-5xl font-bold">{config.price}</p>
            <p className="mt-1 text-xs text-muted">{config.priceNote}</p>
            <p className="mt-5 text-sm text-muted">Everything listed above. Nothing extra to pay for the build.</p>
            <ul className="mt-4 space-y-1 text-sm"><li>✓ Ready in {config.deliveryTime}</li><li>✓ Design revisions included</li><li>✓ 30 days free support</li></ul>
            <a href="#get-started" className="btn btn-solid mt-7">Get Started →</a>
            <p className="mt-4 text-[11px] text-muted">Not included: domain and hosting renewals (paid yearly to the provider) and paid advertising.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Steps() {
  const s = [["01", "Tell us about your salon", "Fill the 60-second form below."], ["02", "Free 30-min call", "We talk through your services, style and photos."], ["03", `We build it in ${config.deliveryTime}`, "You review and we refine the design."], ["04", "Launch and get bookings", "Share your link on Instagram, WhatsApp and Google."]];
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <Reveal><Head eyebrow="How it works" center>Four simple steps</Head></Reveal>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.07}><div className="border-t border-ink pt-5"><span className="font-serif text-3xl text-accent">{n}</span><h3 className="mt-3 text-xl">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Portfolio() {
  return (
    <section className="section overflow-hidden">
      <div className="container-x">
        <Reveal><Head eyebrow="Sample designs" center>Styles that suit your salon</Head><p className="mx-auto mt-3 max-w-md text-center text-sm text-muted">Sample concepts. Your site is designed around your salon, your colors and your photos.</p></Reveal>
        <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-8 overflow-x-auto px-5 pb-6 md:justify-center" tabIndex={0} aria-label="Sample website designs">
          {[0, 1, 2].map((i) => (<div key={i} className="shrink-0 snap-center"><PhoneMockup i={i} /></div>))}
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  const w = [["Made for women-only salons", "We respect your clients' privacy. No client photos are published without permission."], ["Fast turnaround", `Live in ${config.deliveryTime}, not months.`], ["Built for phones first", "Most of your clients browse on mobile, so the site is designed for it."], ["Talk to the designer", "No account managers. You speak directly with the person building your site."]];
  return (
    <section className="section bg-ink text-white">
      <div className="container-x">
        <Reveal><Head eyebrow={`Why ${config.brand}`} light>A website partner who gets salons</Head></Reveal>
        <div className="mt-12 grid gap-px bg-white/15 sm:grid-cols-2">
          {w.map(([t, d], n) => (<Reveal key={t} delay={n * 0.06} className="bg-ink p-8"><h3 className="text-2xl">{t}</h3><p className="mt-2 text-sm text-white/65">{d}</p></Reveal>))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  if (!config.enableTestimonials) return null;
  return (
    <section className="section">
      <div className="container-x"><Head eyebrow="Testimonial" center>What our customers say</Head>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {[1, 2].map((n) => (
            <div key={n} className="grid grid-cols-[140px_1fr] items-end gap-5">
              <Photo name={`client${n}`} alt="Salon customer" className="aspect-[3/4]" tone={n} />
              <div><span className="font-serif text-5xl leading-none text-accent">&ldquo;</span><p className="text-sm">TODO: real client testimonial</p><p className="mt-3 font-serif text-lg font-semibold">TODO Name, Salon</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="section bg-paper">
      <div className="container-x max-w-3xl">
        <Reveal><Head eyebrow="FAQ" center>Questions salon owners ask</Head></Reveal>
        <div className="mt-10 divide-y divide-line border-y border-line bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-semibold">{f.q}<span className="text-2xl font-light text-accent transition-transform group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="paper-texture px-5 py-20 text-center">
      <div className="container-x">
        <p className="eyebrow mb-3">Ready when you are</p>
        <h2 className="mx-auto max-w-2xl text-[2rem] md:text-[2.8rem]">Ready for a website your clients will love?</h2>
        <p className="mt-3 text-muted">Complete salon website for {config.price}. Ready in {config.deliveryTime}.</p>
        <a href="#get-started" className="btn btn-solid mt-8">Book My Free Call →</a>
      </div>
    </section>
  );
}
