import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Logo } from "./Logo";
import { business, navLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-[var(--color-text-muted)]">
              Honest residential HVAC service for Huntersville and the
              surrounding Lake Norman area.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-3 text-[var(--color-text-muted)]">
                <MapPin size={16} className="mt-0.5 text-[var(--color-accent)]" />
                <span>
                  {business.city}, {business.state}
                </span>
              </li>
              <li className="flex items-start gap-3 text-[var(--color-text-muted)]">
                <Clock size={16} className="mt-0.5 text-[var(--color-accent)]" />
                <span>{business.hours}</span>
              </li>
              <li>
                <a
                  href={business.phoneHref}
                  className="inline-flex items-start gap-3 text-[var(--color-text-primary)] hover:text-[var(--color-accent)]"
                >
                  <Phone size={16} className="mt-0.5 text-[var(--color-accent)]" />
                  <span>{business.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={business.emailHref}
                  className="inline-flex items-start gap-3 text-[var(--color-text-primary)] hover:text-[var(--color-accent)]"
                >
                  <Mail size={16} className="mt-0.5 text-[var(--color-accent)]" />
                  <span>{business.email}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--color-border-subtle)] pt-6 text-xs text-[var(--color-text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {business.name}. {business.licenseLabel}.
          </p>
          <p>Huntersville, NC</p>
        </div>
      </div>
    </footer>
  );
}
