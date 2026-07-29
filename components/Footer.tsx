import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { FOOTER_LINKS, CONTACT_INFO } from "@/lib/constants";

// const socialLinks = [
//   { icon: Linkedin, href: "#", label: "LinkedIn" },
//   { icon: Twitter, href: "#", label: "Twitter" },
//   { icon: Github, href: "#", label: "GitHub" },
// ];

export function Footer() {
  return (
    <footer className="border-t border-very-light-blue bg-white">
      <div className="container-wide section-padding !py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="text-xl font-semibold text-brand-navy">
              Bayt<span className="text-primary">Code</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-medium-gray">
              BaytCode Technologies Pvt Ltd — delivering modern digital
              solutions for growing businesses worldwide.
            </p>
            {/* <div className="mt-6 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-very-light-blue text-brand-navy transition-colors hover:bg-primary/20 hover:text-brand-accent"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div> */}
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-dark-gray">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.quick.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-medium-gray transition-colors hover:text-brand-navy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-dark-gray">
              Services
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-medium-gray transition-colors hover:text-brand-navy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-dark-gray">
              Contact
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-start gap-3 text-sm text-medium-gray transition-colors hover:text-brand-navy"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
                  className="flex items-start gap-3 text-sm text-medium-gray transition-colors hover:text-brand-navy"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-medium-gray">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {CONTACT_INFO.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-very-light-blue pt-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {FOOTER_LINKS.legal.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-medium-gray transition-colors hover:text-brand-navy"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <p className="mt-4 text-sm text-medium-gray">
            © 2026 BaytCode Technologies Pvt Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
