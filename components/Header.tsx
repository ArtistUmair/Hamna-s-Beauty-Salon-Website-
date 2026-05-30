"use client";

import { useState } from "react";
import { ButtonLink } from "./ButtonLink";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Bridal", href: "#bridal" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
];

const phoneHref = "tel:+924235170702";
const whatsappHref = "https://wa.me/923144629022";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rose/10 bg-ivory/95 shadow-sm backdrop-blur-xl">
      <div className="section-shell flex min-h-[4.5rem] items-center justify-between gap-4 py-3 lg:min-h-20 lg:py-0">
        <a href="#home" className="focus-ring rounded-md">
          <span className="block font-display text-xl leading-none text-charcoal sm:text-2xl">
            Hamna&apos;s Beauty Salon
          </span>
          <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.2em] text-rose">
            Beauty Salon & Bridal Studio
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="focus-ring rounded-full px-4 py-2 text-sm font-semibold text-charcoal/75 transition hover:bg-rose/10 hover:text-charcoal"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink href={whatsappHref} target="_blank" rel="noreferrer" variant="secondary">
            WhatsApp
          </ButtonLink>
          <ButtonLink href={phoneHref}>Call Now</ButtonLink>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((current) => !current)}
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-rose/20 bg-white/75 text-charcoal shadow-sm lg:hidden"
        >
          <span className="sr-only">Toggle navigation menu</span>
          <span className="relative block h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[14px] h-0.5 w-5 bg-current transition ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`border-t border-rose/10 bg-ivory/95 lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="section-shell grid gap-2 py-4" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="focus-ring rounded-full px-4 py-3 text-sm font-semibold text-charcoal/75 transition hover:bg-rose/10"
            >
              {item.label}
            </a>
          ))}
          <ButtonLink href={phoneHref} className="mt-2 w-full">
            Call Now
          </ButtonLink>
          <ButtonLink
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            variant="secondary"
            className="w-full"
          >
            WhatsApp Inquiry
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
