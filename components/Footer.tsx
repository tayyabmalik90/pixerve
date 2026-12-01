import { config, whatsappLink } from "@/lib/config";

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-line bg-white/95 p-3 backdrop-blur md:hidden">
      <a href="#get-started" className="btn btn-solid flex-1 !min-h-12">Book Free Call</a>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex h-12 w-12 items-center justify-center bg-[#25D366] text-xl text-white">💬</a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-paper px-5 pb-28 pt-14 md:pb-12">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div><p className="font-serif text-xl font-bold uppercase tracking-[.3em]">{config.brand}</p><p className="mt-3 max-w-xs text-sm text-muted">Websites for beauty parlors and ladies&apos; salons.</p></div>
          <div className="text-sm"><p className="font-semibold">Explore</p><ul className="mt-3 space-y-1.5 text-muted"><li><a href="#package">What you get</a></li><li><a href="#pricing">Pricing</a></li><li><a href="#faq">FAQ</a></li><li><a href="#get-started">Book a call</a></li></ul></div>
          <div className="text-sm"><p className="font-semibold">Contact</p><ul className="mt-3 space-y-1.5 text-muted"><li><a className="underline" href={`mailto:${config.email}`}>{config.email}</a></li><li><a className="underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp us</a></li></ul></div>
        </div>
        <div id="privacy" className="mt-10 scroll-mt-20 space-y-3 border-t border-line pt-6 text-xs text-muted">
          <p><b>Privacy Policy:</b> We collect the details you submit (name, phone, salon, city, optional email and preferences) only to contact you about your website enquiry. We do not sell your data. To remove your details, email {config.email}.</p>
          <p><b>Terms:</b> The price shown covers the website build described on this page. Domain and hosting renewals are paid to the provider. TODO: have these texts reviewed before publishing.</p>
          <p>© 2026 {config.brand}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
