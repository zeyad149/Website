import type { Locale, SiteContent } from "@/content/types";
import { siteConfig } from "@/content/site";

/**
 * Footer — contact details, social links (edit them in content/site.ts)
 * and the medical disclaimer. The disclaimer must stay on the site.
 */
export default function Footer({ locale, t }: { locale: Locale; t: SiteContent }) {
  const year = new Date().getFullYear();
  const location = siteConfig.contact.location[locale];

  return (
    <footer className="border-t border-sand-100/10 bg-ink-900">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <p className="text-xl font-bold text-sand-100">{t.brand}</p>
            <p className="mt-3 max-w-xs leading-relaxed text-sand-400">
              {t.footer.tagline}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-sand-400">
              {t.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sand-200 transition-colors hover:text-ember-300"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sand-200 transition-colors hover:text-ember-300"
                  dir="ltr"
                >
                  {siteConfig.contact.whatsapp}
                </a>
              </li>
              <li className="text-sand-400">{location}</li>
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-sand-400">
              {t.footer.followTitle}
            </h2>
            <ul className="mt-4 space-y-3">
              {siteConfig.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sand-200 transition-colors hover:text-ember-300"
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Medical disclaimer — keep this. */}
        <div className="mt-14 rounded-2xl border border-sand-100/10 bg-ink-950 p-6">
          <h2 className="text-sm font-bold text-sand-300">
            {t.footer.disclaimerTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-sand-400">
            {t.footer.disclaimer}
          </p>
        </div>

        <p className="mt-10 text-center text-sm text-sand-500">
          © {year} {t.brand} — {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
