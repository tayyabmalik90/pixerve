// Edit everything here. Nothing else in the codebase hardcodes these values.
export const config = {
  brand: "Pixerve",
  price: process.env.NEXT_PUBLIC_PRICE ?? "PKR 49,000", // TODO: set your real price
  priceNote: "One-time payment. No hidden fees.",
  deliveryTime: "7 working days",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP ?? "923224225055", // international format, no +
  calendlyUrl: "https://calendly.com/teyyabhanif/30min",
  email: "teyyabhanif@gmail.com",
  enableTestimonials: false,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://pixerve.vercel.app",
};

export const whatsappLink = (msg = "Hi! I'd like a website for my salon.") =>
  `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(msg)}`;

export const included = [
  "Custom-designed, mobile-friendly website for your salon",
  "Services & price menu",
  "Photo gallery / before & after showcase",
  "Online booking or \"Book on WhatsApp\" button",
  "Google Maps location & opening hours",
  "Instagram feed & social links",
  "Customer reviews section",
  "Contact form & click-to-call",
  "Basic SEO so \"salon near me\" searches can find you",
  "Hosting setup & free SSL",
  "30 days of free support after launch",
];

export const faqs = [
  { q: "How long does it take?", a: `Most salon websites are live within ${config.deliveryTime} from the day we receive your photos and service list.` },
  { q: "What do I need to provide?", a: "Your salon name, services with prices, a few photos (phone photos are fine), opening hours and your location. We guide you through it on the call." },
  { q: "Can my clients book online?", a: "Yes. Clients can book an appointment through a booking form or tap straight into WhatsApp to confirm with you." },
  { q: "Do I own the website?", a: "Yes, 100%. The website, design and content belong to you." },
  { q: "What about domain and hosting?", a: "We set everything up for you. Domain and hosting renewals are paid yearly to the provider directly, and we tell you exactly what to expect before you pay." },
  { q: "Can I change prices and photos later?", a: "Yes. We show you how, or you can message us and we'll update them for you." },
  { q: "I run a home-based parlor. Is this for me?", a: "Absolutely. Home-based parlors and small salons are exactly who this package is designed for." },
  { q: "What if I want changes after launch?", a: "You get 30 days of free support after launch, and revisions are included while we design." },
];
