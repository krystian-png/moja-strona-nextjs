"use client"

import Link from "next/link"
import type { ReactNode } from "react"

type FooterLink = { href: string; label: string }

const services: FooterLink[] = [
  { href: "/uslugi", label: "Zmiana wpisu w KRS" },
  { href: "/uslugi/zmiana-zarzadu-spolki-zoo", label: "Zmiana zarządu w KRS" },
  { href: "/uslugi/zmiana-umowy-spolki-zoo", label: "Zmiana umowy spółki" },
  { href: "/uslugi/zmiana-adresu-spolki-zoo", label: "Zmiana adresu spółki" },
  { href: "/uslugi/zmiana-wspolnika-spolki-zoo", label: "Zmiana wspólnika spółki" },
  { href: "/uslugi/prokurent-krs", label: "Wpis prokurenta do KRS" },
  { href: "/cennik", label: "Cennik usług KRS" },
]
const company: FooterLink[] = [
  { href: "/o-nas", label: "O nas" },
  { href: "/blog", label: "Blog KRS" },
  { href: "/publikacje", label: "Nasze publikacje" },
  { href: "/ksiegowi", label: "Dla księgowych" },
  { href: "/kontakt", label: "Kontakt" },
]
const help: FooterLink[] = [
  { href: "/regulamin", label: "Regulamin" },
  { href: "/polityka-prywatnosci", label: "Polityka prywatności" },
]
const contact = [
  { href: "tel:+48572234779", label: "572 234 779", path: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" },
  { href: "mailto:biuro@zmianakrs.pl", label: "biuro@zmianakrs.pl", path: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
]
const social = [
  { href: "https://www.facebook.com/profile.php?id=61588617781836", label: "Facebook", path: "M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.25c-1.23 0-1.61.76-1.61 1.54V12h2.74l-.44 2.89h-2.3v6.99A10 10 0 0022 12z" },
  { href: "https://www.linkedin.com/company/zmianakrs-pl/", label: "LinkedIn", path: "M19 3A2 2 0 0121 5V19A2 2 0 0119 21H5A2 2 0 013 19V5A2 2 0 015 3H19ZM8.34 18.34V9.67H5.67v8.67h2.67ZM7 8.5a1.55 1.55 0 100-3.1 1.55 1.55 0 000 3.1Zm11.34 9.84v-4.73c0-2.53-1.35-3.71-3.15-3.71-1.45 0-2.1.8-2.46 1.36v-1.17h-2.67v8.25h2.67v-4.61c0-1.22.23-2.4 1.74-2.4 1.49 0 1.51 1.39 1.51 2.48v4.53h2.36Z" },
]
const linkClassName = "inline-block py-1 text-[15px] leading-6 text-[#DCE6F6] transition-colors hover:text-white lg:text-base"

function FooterColumn({ title, links, children }: { title: string; links: FooterLink[]; children?: ReactNode }) {
  return (
    <div>
      <h4 className="mb-3 text-lg font-semibold">{title}</h4>
      <ul className="space-y-1">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} className={linkClassName}>{label}</Link>
          </li>
        ))}
        {children}
      </ul>
    </div>
  )
}

export type FooterProps = {
  className?: string
  variant?: "default" | "english"
}

export default function Footer({
  className,
  variant = "default",
}: FooterProps = {}) {
  const currentYear = new Date().getFullYear()
  const socialLinks = {
    facebook: "https://www.facebook.com/profile.php?id=61588617781836",
    linkedin: "https://www.linkedin.com/company/zmianakrs-pl/",
  }
  const footerLinks = [
    { href: "https://kancelaria-karpiuk.pl", label: "Krystian Karpiuk Kancelaria Radcy Prawnego", external: true },
  ]

  if (variant === "default") {
    return (
      <footer className={["bg-[#111E41] text-white", className ?? "mt-12"].join(" ")} role="contentinfo">
        <div className="w-full px-6 py-12 lg:py-16">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-x-12">
              <div className="col-span-2 lg:col-span-1">
                <h3 className="text-2xl font-bold">ZmianaKRS</h3>
                <p className="mt-2 text-base text-[#DCE6F6]">
                  Profesjonalne usługi KRS dla Twojej firmy.
                </p>
                <div className="mt-6 flex flex-col items-start gap-3">
                  {contact.map(({ href, label, path }) => (
                    <a key={href} href={href} className="inline-flex items-center gap-3 text-lg font-semibold">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#20376F] text-[#E7A944]">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={path} />
                        </svg>
                      </span>
                      <span className="text-white transition-colors hover:text-[#E7A944]">{label}</span>
                    </a>
                  ))}
                </div>
                <div className="mt-6 flex gap-3">
                  {social.map(({ href, label, path }) => (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener"
                      aria-label={label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3459A2] transition-colors hover:border-[#E7A944]"
                    >
                      <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d={path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              <FooterColumn title="Usługi" links={services} />
              <div className="flex flex-col gap-10 lg:contents">
                <FooterColumn title="Firma" links={company} />
                <FooterColumn title="Pomoc" links={help}>
                  <li>
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new CustomEvent("openCookieSettings"))}
                      className={`${linkClassName} text-left`}
                    >
                      Zmiana ustawień cookies
                    </button>
                  </li>
                </FooterColumn>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-3 border-t border-[#3459A2] pt-6 text-sm text-[#DCE6F6] md:flex-row md:justify-between">
              <p>&copy; {currentYear} ZmianaKRS. Wszystkie prawa zastrzeżone.</p>
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener" className="transition-colors hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    )
  }

  const footerClassName = [
    "bg-slate-900 text-white",
    className ?? "mt-12",
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <footer className={footerClassName} role="contentinfo">
      <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex flex-col items-start gap-4">
              <ul className="space-y-3 text-base font-semibold text-white md:text-lg">
                <li>
                  <Link
                    href="/en/terms-of-service"
                    className="transition-colors hover:text-amber-400"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/en/cookie-policy"
                    className="transition-colors hover:text-amber-400"
                  >
                    Privacy and Cookies Policy
                  </Link>
                </li>
              </ul>
            </div>

          <div className="text-center w-full">
            <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
              <div className="flex items-center space-x-2 lg:justify-end">
                <div className="rounded-full bg-blue-600 p-1.5">
                  <svg
                    className="h-4 w-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <a
                    href="tel:+48572234779"
                    className="text-base font-semibold text-white transition-colors hover:text-amber-400"
                  >
                    +48 572 234 779
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-2 lg:justify-end">
                <div className="rounded-full bg-blue-600 p-1.5">
                  <svg
                    className="h-4 w-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <a
                    href="mailto:biuro@zmianakrs.pl"
                    className="text-base font-semibold text-white transition-colors hover:text-amber-400"
                  >
                    biuro@zmianakrs.pl
                  </a>
                </div>
              </div>
            </div>

            <div
              className="mt-4 flex items-center gap-3 justify-center"
            >
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-600 text-white transition-colors hover:border-amber-400 hover:text-amber-400"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.25c-1.23 0-1.61.76-1.61 1.54V12h2.74l-.44 2.89h-2.3v6.99A10 10 0 0022 12z" />
                </svg>
              </a>
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-600 text-white transition-colors hover:border-amber-400 hover:text-amber-400"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M19 3A2 2 0 0121 5V19A2 2 0 0119 21H5A2 2 0 013 19V5A2 2 0 015 3H19ZM8.34 18.34V9.67H5.67v8.67h2.67ZM7 8.5a1.55 1.55 0 100-3.1 1.55 1.55 0 000 3.1Zm11.34 9.84v-4.73c0-2.53-1.35-3.71-3.15-3.71-1.45 0-2.1.8-2.46 1.36v-1.17h-2.67v8.25h2.67v-4.61c0-1.22.23-2.4 1.74-2.4 1.49 0 1.51 1.39 1.51 2.48v4.53h2.36Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-gray-700 pt-4 text-left">
          <p className="text-xs text-gray-300">
            &copy; {currentYear} ZmianaKRS. Wszystkie prawa zastrzeżone.
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-300">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener" : undefined}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
