"use client";
import { useEffect, useState } from "react";
import { config, whatsappLink } from "@/lib/config";

const needsOptions = ["Online booking", "Show services & prices", "Photo gallery", "Google Maps / location", "Get more customers", "Other"];
const styles = ["Luxury", "Minimal", "Colorful", "Not sure"];
const times = ["Morning", "Afternoon", "Evening"];

type Form = {
  name: string; whatsapp: string; salon: string; city: string; email: string;
  hasWebsite: "" | "yes" | "no"; social: string; needs: string[]; style: string; notes: string; callTime: string;
  consent: boolean; website_url: string;
};
const empty: Form = { name: "", whatsapp: "", salon: "", city: "", email: "", hasWebsite: "", social: "", needs: [], style: "", notes: "", callTime: "", consent: false, website_url: "" };

export function LeadForm() {
  const [step, setStep] = useState(1);
  const [f, setF] = useState<Form>(empty);
  const [err, setErr] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [host, setHost] = useState("");

  useEffect(() => { setHost(window.location.hostname); }, []);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((p) => ({ ...p, [k]: v }));
  const toggleNeed = (n: string) => set("needs", f.needs.includes(n) ? f.needs.filter((x) => x !== n) : [...f.needs, n]);

  function next() {
    if (f.name.trim().length < 2) return setErr("Please enter your name");
    if (!/^[+0-9\s-]{8,20}$/.test(f.whatsapp.trim())) return setErr("Enter a valid WhatsApp number with country code");
    if (f.salon.trim().length < 2) return setErr("Please enter your salon name");
    if (f.city.trim().length < 2) return setErr("Please enter your city");
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) return setErr("Enter a valid email or leave it empty");
    setErr(""); setStep(2);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!f.consent) return setErr("Please tick the consent box so we can contact you");
    setLoading(true); setErr("");
    const utm: Record<string, string> = {};
    new URLSearchParams(window.location.search).forEach((v, k) => { if (/^(utm_|fbclid)/.test(k)) utm[k] = v; });
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, hasWebsite: f.hasWebsite || undefined, utm }) });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong");
      setDone(true);
      setTimeout(() => document.getElementById("get-started")?.scrollIntoView({ behavior: "smooth" }), 100);
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong. Please try WhatsApp.");
    } finally { setLoading(false); }
  }

  const calendly = `${config.calendlyUrl}?embed_domain=${host}&embed_type=Inline&hide_gdpr_banner=1&name=${encodeURIComponent(f.name)}&email=${encodeURIComponent(f.email)}`;

  return (
    <section id="get-started" className="section scroll-mt-16 bg-gradient-to-b from-cream to-blush/60">
      <div className="container-x max-w-2xl">
        <div className="text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-rosedeep">Get started</p>
          <h2 className="text-4xl font-bold md:text-5xl">Tell us what your salon needs</h2>
          <p className="mt-3 text-plum/70">Takes 60 seconds. Then pick a time for your free call.</p>
        </div>

        <div className="mt-8 rounded-[2rem] border border-rose/20 bg-white p-6 shadow-xl md:p-8">
          {done ? (
            <div>
              <div className="text-center">
                <div className="text-4xl">🎉</div>
                <h3 className="mt-2 text-3xl font-bold">Thank you, {f.name.split(" ")[0]}!</h3>
                <p className="mt-2 text-plum/70">We&apos;ve got your details. Pick a time below for your free 30-minute call.</p>
              </div>
              <iframe title="Book a free call" src={calendly} className="mt-6 h-[680px] w-full rounded-2xl border-0" loading="lazy" />
              <p className="mt-4 text-center text-sm text-plum/70">Prefer chat? <a className="font-semibold text-rosedeep underline" href={whatsappLink(`Hi, I'm ${f.name} from ${f.salon}.`)} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="mb-6" aria-label={`Step ${step} of 2`}>
                <div className="mb-2 flex justify-between text-xs font-semibold text-plum/60"><span>Step {step} of 2</span><span>{step === 1 ? "About you" : "Your needs"}</span></div>
                <div className="h-2 rounded-full bg-blush"><div className="h-2 rounded-full bg-rosedeep transition-all" style={{ width: step === 1 ? "50%" : "100%" }} /></div>
              </div>
              <input type="text" name="website_url" value={f.website_url} onChange={(e) => set("website_url", e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

              {step === 1 ? (
                <div className="grid gap-4">
                  <label className="grid gap-1.5 text-sm font-semibold">Full name *<input className="field" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} /></label>
                  <label className="grid gap-1.5 text-sm font-semibold">WhatsApp number * <span className="font-normal text-plum/50">(with country code)</span><input className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="+92 300 1234567" value={f.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} /></label>
                  <label className="grid gap-1.5 text-sm font-semibold">Salon name *<input className="field" autoComplete="organization" value={f.salon} onChange={(e) => set("salon", e.target.value)} /></label>
                  <label className="grid gap-1.5 text-sm font-semibold">City *<input className="field" autoComplete="address-level2" value={f.city} onChange={(e) => set("city", e.target.value)} /></label>
                  <label className="grid gap-1.5 text-sm font-semibold">Email <span className="font-normal text-plum/50">(optional)</span><input className="field" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>
                  {err && <p role="alert" className="text-sm font-semibold text-red-600">{err}</p>}
                  <button type="button" onClick={next} className="btn-primary w-full">Continue →</button>
                </div>
              ) : (
                <div className="grid gap-5">
                  <fieldset><legend className="mb-2 text-sm font-semibold">Do you already have a website?</legend>
                    <div className="flex gap-3">{(["yes", "no"] as const).map((v) => (<button type="button" key={v} onClick={() => set("hasWebsite", v)} aria-pressed={f.hasWebsite === v} className={`min-h-11 flex-1 rounded-full border-2 font-semibold capitalize ${f.hasWebsite === v ? "border-rosedeep bg-rosedeep text-white" : "border-rose/30 bg-white"}`}>{v}</button>))}</div>
                  </fieldset>
                  <label className="grid gap-1.5 text-sm font-semibold">Instagram / Facebook page link <span className="font-normal text-plum/50">(optional)</span><input className="field" value={f.social} onChange={(e) => set("social", e.target.value)} /></label>
                  <fieldset><legend className="mb-2 text-sm font-semibold">What do you need most?</legend>
                    <div className="flex flex-wrap gap-2">{needsOptions.map((n) => (<button type="button" key={n} onClick={() => toggleNeed(n)} aria-pressed={f.needs.includes(n)} className={`min-h-10 rounded-full border-2 px-4 text-sm font-semibold ${f.needs.includes(n) ? "border-rosedeep bg-rosedeep text-white" : "border-rose/30 bg-white"}`}>{n}</button>))}</div>
                  </fieldset>
                  <fieldset><legend className="mb-2 text-sm font-semibold">Preferred style</legend>
                    <div className="flex flex-wrap gap-2">{styles.map((n) => (<button type="button" key={n} onClick={() => set("style", n)} aria-pressed={f.style === n} className={`min-h-10 rounded-full border-2 px-4 text-sm font-semibold ${f.style === n ? "border-plum bg-plum text-white" : "border-rose/30 bg-white"}`}>{n}</button>))}</div>
                  </fieldset>
                  <fieldset><legend className="mb-2 text-sm font-semibold">Best time to call</legend>
                    <div className="flex flex-wrap gap-2">{times.map((n) => (<button type="button" key={n} onClick={() => set("callTime", n)} aria-pressed={f.callTime === n} className={`min-h-10 rounded-full border-2 px-4 text-sm font-semibold ${f.callTime === n ? "border-plum bg-plum text-white" : "border-rose/30 bg-white"}`}>{n}</button>))}</div>
                  </fieldset>
                  <label className="grid gap-1.5 text-sm font-semibold">Anything else?<textarea className="field min-h-24" value={f.notes} onChange={(e) => set("notes", e.target.value)} /></label>
                  <label className="flex items-start gap-3 text-sm"><input type="checkbox" className="mt-1 h-5 w-5 accent-[#b84a66]" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} /><span>I agree to be contacted about my enquiry. <a href="#privacy" className="underline">Privacy policy</a></span></label>
                  {err && <p role="alert" className="text-sm font-semibold text-red-600">{err}</p>}
                  <div className="flex gap-3"><button type="button" onClick={() => { setErr(""); setStep(1); }} className="btn-ghost">Back</button><button type="submit" disabled={loading} className="btn-primary flex-1 disabled:opacity-60">{loading ? "Sending..." : "Submit & Book My Call →"}</button></div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
