import { config, faqs, included } from "@/lib/config";
import { Reveal } from "./Reveal";
import { LaptopMockup, PhoneMockup } from "./Mockups";

const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="text-4xl font-bold leading-tight md:text-5xl">{children}</h2>;
const Eyebrow = ({ children }: { children: React.ReactNode }) => <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-rosedeep">{children}</p>;

export function Problem() {
  const pains = [
    ["📱", "Clients only find you through Instagram DMs", "Prices, timings and availability get lost in chats."],
    ["🕒", "No way to book at midnight", "Clients decide at night. If they can't book, they go elsewhere."],
    ["🪞", "You look less professional than competitors", "The salon down the road has a website. Clients notice."],
    ["📍", "\"Salon near me\" doesn't show you", "Without a website, Google has little to show for your salon."],
  ];
  return (
    <section className="section bg-white">
      <div className="container-x">
        <Reveal><Eyebrow>Sound familiar?</Eyebrow><H2>Your work is beautiful. Your online presence should be too.</H2></Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {pains.map(([i, t, d], n) => (
            <Reveal key={t} delay={n * 0.07}>
              <div className="h-full rounded-3xl border border-rose/20 bg-cream p-6"><div className="text-3xl">{i}</div><h3 className="mt-3 text-2xl font-semibold">{t}</h3><p className="mt-1 text-plum/70">{d}</p></div>
            </Reveal>
          ))}
        </div>
        <Reveal><p className="mt-10 text-center font-serif text-2xl italic text-rosedeep">A proper website fixes all four. Here&apos;s what you get.</p></Reveal>
      </div>
    </section>
  );
}

export function Package() {
  return (
    <section className="section">
      <div className="container-x grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <Eyebrow>What you get</Eyebrow>
          <H2>Everything your salon needs online, in one package</H2>
          <ul className="mt-7 space-y-3">
            {included.map((x) => (
              <li key={x} className="flex gap-3"><span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rosedeep text-xs text-white">✓</span><span>{x}</span></li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}><LaptopMockup i={0} /><div className="mt-8"><PhoneMockup i={2} /></div></Reveal>
      </div>
    </section>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="section bg-gradient-to-b from-blush/60 to-cream">
      <div className="container-x">
        <Reveal className="mx-auto max-w-md">
          <div className="relative rounded-[2rem] border-2 border-gold bg-white p-8 text-center shadow-xl">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wider text-white">The only package</span>
            <h2 className="text-3xl font-bold">Complete Salon Website</h2>
            <p className="mt-4 font-serif text-6xl font-bold text-rosedeep">{config.price}</p>
            <p className="mt-1 text-sm text-plum/60">{config.priceNote}</p>
            <p className="mt-5 text-plum/80">Everything listed above. Nothing extra to pay for the build.</p>
            <ul className="mt-5 space-y-1 text-left text-sm text-plum/80">
              <li>✓ Ready in {config.deliveryTime}</li><li>✓ Design revisions included</li><li>✓ 30 days free support</li>
            </ul>
            <a href="#get-started" className="btn-primary mt-6 w-full">Get Started →</a>
            <p className="mt-4 text-xs text-plum/50">Not included: domain and hosting renewals (paid yearly to the provider), and paid advertising.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Steps() {
  const s = [["1", "Tell us about your salon", "Fill the 60-second form below."], ["2", "Free 30-min call", "We talk through your services, style and photos."], ["3", `We build it in ${config.deliveryTime}`, "You review and we refine the design."], ["4", "Launch and get bookings", "Share your link on Instagram, WhatsApp and Google."]];
  return (
    <section className="section bg-white">
      <div className="container-x">
        <Reveal><Eyebrow>How it works</Eyebrow><H2>Four simple steps</H2></Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.08}><div className="h-full rounded-3xl bg-cream p-6"><div className="flex h-11 w-11 items-center justify-center rounded-full bg-plum font-serif text-xl text-white">{n}</div><h3 className="mt-4 text-xl font-semibold">{t}</h3><p className="mt-1 text-sm text-plum/70">{d}</p></div></Reveal>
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
        <Reveal><Eyebrow>Sample designs</Eyebrow><H2>Styles that suit your salon</H2><p className="mt-3 text-plum/70">Sample concepts. Your site is designed around your salon, your colors and your photos.</p></Reveal>
        <div className="-mx-5 mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4" tabIndex={0} aria-label="Sample website designs">
          {[0, 1, 2].map((i) => (<div key={i} className="shrink-0 snap-center"><PhoneMockup i={i} /></div>))}
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  const w = [["🌸", "Made for women-only salons", "We respect your clients' privacy. No client photos are published without permission."], ["⚡", "Fast turnaround", `Live in ${config.deliveryTime}, not months.`], ["📱", "Built for phones first", "Most of your clients browse on mobile, so the site is designed for it."], ["💬", "Talk to the designer", "No account managers. You speak directly with the person building your site."]];
  return (
    <section className="section bg-plum text-cream">
      <div className="container-x">
        <Reveal><Eyebrow>Why {config.brand}</Eyebrow><h2 className="text-4xl font-bold md:text-5xl">A website partner who gets salons</h2></Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {w.map(([i, t, d], n) => (<Reveal key={t} delay={n * 0.07}><div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6"><div className="text-3xl">{i}</div><h3 className="mt-3 text-2xl font-semibold">{t}</h3><p className="mt-1 text-cream/70">{d}</p></div></Reveal>))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  if (!config.enableTestimonials) return null;
  return (
    <section className="section">
      <div className="container-x"><H2>Happy salon owners</H2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[1, 2, 3].map((n) => (<div key={n} className="rounded-3xl bg-white p-6"><p>&ldquo;TODO: real testimonial&rdquo;</p><p className="mt-4 text-sm font-semibold">TODO Name, Salon, City</p></div>))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="section bg-white">
      <div className="container-x max-w-3xl">
        <Reveal><Eyebrow>FAQ</Eyebrow><H2>Questions salon owners ask</H2></Reveal>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-rose/20 bg-cream px-5 py-4 open:bg-blush/40">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">{f.q}<span className="text-2xl text-rosedeep transition-transform group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-plum/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="section bg-gradient-to-br from-rosedeep to-plum text-center text-white">
      <div className="container-x"><h2 className="text-4xl font-bold md:text-5xl">Ready for a website your clients will love?</h2>
        <p className="mt-3 text-white/80">Complete salon website for {config.price}. Ready in {config.deliveryTime}.</p>
        <a href="#get-started" className="btn-primary mt-7 !bg-none !bg-white !text-plum">Book My Free Call →</a>
      </div>
    </section>
  );
}
