import { config, whatsappLink } from "@/lib/config";

export function StickyMobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-rose/20 bg-cream/95 p-3 backdrop-blur md:hidden">
      <a href="#get-started" className="btn-primary flex-1 !min-h-12 text-sm">Book Free Call</a>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-xl text-white">💬</a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-plum px-5 pb-28 pt-12 text-cream/80 md:pb-12">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row">
          <div><p className="font-serif text-3xl font-bold text-white">{config.brand}<span className="text-rose">.</span></p><p className="mt-2 max-w-xs text-sm">Websites for beauty parlors and ladies&apos; salons.</p></div>
          <div className="text-sm"><p><a className="underline" href={`mailto:${config.email}`}>{config.email}</a></p><p className="mt-1"><a className="underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp us</a></p></div>
        </div>
        <div id="privacy" className="mt-8 scroll-mt-20 space-y-3 border-t border-white/10 pt-6 text-xs text-cream/60">
          <p><b>Privacy Policy:</b> We collect the details you submit (name, phone, salon, city, optional email and preferences) only to contact you about your website enquiry. We do not sell your data. To remove your details, email {config.email}.</p>
          <p><b>Terms:</b> The price shown covers the website build described on this page. Domain and hosting renewals are paid to the provider. TODO: have these texts reviewed before publishing.</p>
          <p>© 2026 {config.brand}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
