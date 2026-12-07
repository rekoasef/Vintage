import Link from "next/link";
import { footerNav, site } from "@/config/site";
import { Logo } from "@/components/layout/logo";
import { FacebookIcon, InstagramIcon, PinterestIcon, TikTokIcon } from "@/components/ui/brand-icons";

const socials = [
  { key: "instagram", label: "Instagram", Icon: InstagramIcon },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon },
  { key: "pinterest", label: "Pinterest", Icon: PinterestIcon },
  { key: "tiktok", label: "TikTok", Icon: TikTokIcon },
] as const;

export function Footer() {
  return (
    <footer className="bg-warm-white">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-10 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:gap-8">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-5 text-[13px] leading-relaxed text-muted">{site.tagline}</p>
            <ul className="mt-6 flex gap-2" aria-label="Redes sociales">
              {socials.map(({ key, label, Icon }) => {
                const href = site.social[key];
                return (
                  <li key={key}>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-9 place-items-center rounded-full transition-colors hover:bg-sand">
                        <Icon size={18} />
                      </a>
                    ) : (
                      <span title={`${label} — perfil próximamente`} className="grid size-9 place-items-center rounded-full text-charcoal/80">
                        <Icon size={18} />
                        <span className="sr-only">{label} (perfil todavía no disponible)</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-4">
            {Object.entries(footerNav).map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <h2 className="text-[13px] font-medium">{title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="link-underline text-[13px] text-muted hover:text-charcoal">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados. Versión demo — precios, talles y descripciones de ejemplo.</p>
          <p className="flex items-center gap-2">
            Pedidos por WhatsApp · {site.whatsappDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
