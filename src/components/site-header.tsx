"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import { mainNav, site, whatsappLink } from "@/content/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    // Move keyboard / screen-reader focus into the menu, and back when it closes.
    if (open) closeRef.current?.focus();
    else if (wasOpen.current) openRef.current?.focus();
    wasOpen.current = open;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <div
        className={`mx-auto flex h-16 max-w-[78rem] items-center justify-between gap-4 rounded-2xl px-4 transition-all duration-300 md:h-[4.5rem] md:px-8 ${
          solid ? "bg-white/92 shadow-[0_10px_40px_-18px_rgba(23,20,61,0.35)] ring-1 ring-ink/5 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <Link href="/" className="relative block h-7 w-[137px] shrink-0 md:h-8 md:w-[157px]" aria-label={`${site.name}, home`}>
          <Image
            src="/brand/logo-white-480.png"
            alt=""
            fill
            unoptimized
            priority
            className={`object-contain object-left transition-opacity duration-300 ${solid ? "opacity-0" : "opacity-100"}`}
          />
          <Image
            src="/brand/logo-color-480.png"
            alt=""
            fill
            unoptimized
            priority
            className={`object-contain object-left transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`}
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul
            className={`flex items-center gap-1 rounded-full p-1 transition-colors duration-300 ${
              solid ? "bg-mist" : "bg-white/10 ring-1 ring-inset ring-white/20 backdrop-blur-md"
            }`}
          >
            {mainNav.map((item) => {
              const active = isActive(item.href);
              const base = `inline-flex h-10 items-center gap-1 rounded-full px-4 text-sm font-medium transition-colors duration-200 ${
                active
                  ? solid
                    ? "bg-white text-ink shadow-sm"
                    : "bg-white text-ink"
                  : solid
                    ? "text-body hover:text-ink"
                    : "text-white/90 hover:text-white"
              }`;
              if (!("children" in item)) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} className={base} aria-current={active ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={item.href} className="group relative">
                  <Link href={item.href} className={base} aria-current={active ? "page" : undefined}>
                    {item.label}
                    <ChevronDown className="size-3.5 opacity-70 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full w-[22rem] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="rounded-2xl bg-white p-2 shadow-[0_24px_60px_-20px_rgba(23,20,61,0.35)] ring-1 ring-ink/5">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="flex items-start justify-between gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-mist"
                          >
                            <span>
                              <span className="block text-sm font-semibold text-ink">{child.label}</span>
                              <span className="mt-0.5 block text-[13px] leading-snug text-muted">{child.description}</span>
                            </span>
                            <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden h-11 items-center gap-2 rounded-full bg-gold pl-5 pr-1.5 text-sm font-semibold text-ink transition-colors hover:bg-[#f5b457] sm:inline-flex"
          >
            Get a quote
            <span className="grid size-8 place-items-center rounded-full bg-ink text-white">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
          <button
            ref={openRef}
            type="button"
            onClick={() => setOpen(true)}
            className={`grid size-11 place-items-center rounded-full lg:hidden ${
              solid ? "bg-mist text-ink" : "bg-white/15 text-white ring-1 ring-inset ring-white/25 backdrop-blur-md"
            }`}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink text-white transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-[4.75rem] items-center justify-between px-7 pt-3">
          <Image src="/brand/logo-white-480.png" alt="" width={137} height={28} unoptimized className="h-7 w-auto" />
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-11 place-items-center rounded-full bg-white/10"
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-7 pb-8 pt-6">
          <ul className="flex flex-col gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-2.5 font-display text-[1.75rem] font-semibold tracking-tight"
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
                {"children" in item && (
                  <ul className="mb-3 ml-1 flex flex-col border-l border-white/15 pl-4">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className="block py-1.5 text-[15px] text-white/70 hover:text-white">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-3 border-t border-white/10 px-7 py-6">
          <Link
            href="/contact"
            className="flex h-12 items-center justify-center rounded-full bg-gold font-semibold text-ink"
          >
            Get a quote
          </Link>
          <div className="grid grid-cols-2 gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-white/10 text-sm font-semibold"
            >
              <MessageCircle className="size-4" /> WhatsApp
            </a>
            <a
              href={site.phoneHref}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-white/10 text-sm font-semibold"
            >
              <Phone className="size-4" /> Call
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
