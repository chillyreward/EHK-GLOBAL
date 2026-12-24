"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { EhkMark, ArrowMark } from "./ehk-mark";
import { nav } from "@/lib/site";

export function Header() {
  const pathname = usePathname() || "/";
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Scroll lock, Escape to close and a simple focus trap while the menu is open
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const root = menuRef.current;
    const focusables = () =>
      Array.from(root?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [open, close]);

  const overHero = isHome && !scrolled && !open;
  const tone = overHero ? "text-white" : "text-green-700";
  const bar = overHero
    ? "bg-transparent"
    : "bg-paper/95 backdrop-blur border-b border-slate-line";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-3 focus:text-green-900"
      >
        Skip to content
      </a>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${bar} ${tone} ${overHero ? "on-dark" : ""}`}>
        <div className="wrap flex h-[4.5rem] items-center justify-between">
          <Link href="/" className="flex items-center gap-4" aria-label="EHK Global Solutions, home">
            <span className="flex flex-col gap-[5px]">
              <EhkMark className="h-[1.45rem] w-auto" />
              <span className="block h-[2px] w-[3.6rem] bg-current" aria-hidden="true" />
            </span>
            <span className={`hidden h-6 w-px sm:block ${overHero ? "bg-white/35" : "bg-green-700/25"}`} aria-hidden="true" />
            <span className="hidden text-[0.7rem] font-semibold leading-tight tracking-[0.22em] sm:block">
              GLOBAL
              <br />
              SOLUTIONS
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href.replace(/\/$/, ""));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="nav-link py-1 text-[0.95rem] font-medium"
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact/"
              className={`inline-flex min-h-[2.75rem] items-center gap-2 px-5 text-[0.9rem] font-semibold transition-colors ${
                overHero ? "bg-white text-green-900 hover:bg-steel-200" : "bg-green-700 text-white hover:bg-green-500"
              }`}
            >
              Start a conversation
              <ArrowMark className="h-3.5 w-3.5" />
            </Link>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 inline-flex h-12 w-12 items-center justify-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3.5 w-7" aria-hidden="true">
              <span className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-300 ${open ? "top-[6px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-300 ${open ? "top-[6px] -rotate-45" : "top-[12px]"}`} />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="on-dark fixed inset-0 z-40 flex flex-col bg-green-700 px-5 pb-10 pt-28 text-white md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-2">
            {[{ href: "/", label: "Home" }, ...nav].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-white/15 py-5 font-serif text-4xl"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact/" className="btn btn-solid justify-between">
            Start a conversation
            <ArrowMark className="h-4 w-4" />
          </Link>
        </div>
      )}
    </>
  );
}
