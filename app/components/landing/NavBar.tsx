/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Contact", href: "#contact" },
] as const;

export function NavBar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="w-full">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-2">
          <span className="relative h-30 w-24">
            <Image
              src="/logo.png"
              alt="Wave"
              fill
              priority
              className="object-contain w-20 h-20"
            />
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-emerald-950/80 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-emerald-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#download"
            className="hidden h-10 items-center justify-center rounded-lg bg-emerald-900 px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-950 md:inline-flex"
          >
            Download App
          </a>

          <button
            type="button"
            className="md:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
          >
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5.33334 6.66663H18.6667"
                stroke="#1A5A45"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M5.33334 16H26.6667"
                stroke="#1A5A45"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M5.33334 25.3334H26.6667"
                stroke="#1A5A45"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/30"
            aria-label="Close menu overlay"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-full max-w-[420px] bg-[#f4ffe6] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="relative h-7 w-24">
                <Image
                  src="/logo.png"
                  alt="Wave"
                  fill
                  className="object-contain"
                />
              </div>
              <button
                type="button"
                className="grid h-10 w-10 place-items-center rounded-lg text-emerald-950/80 hover:bg-emerald-950/5"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <span className="sr-only">Close</span>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav className="mt-10">
              <ul className="divide-y divide-emerald-950/10 text-base text-emerald-950">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block py-5"
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href="#download"
              onClick={() => setOpen(false)}
              className="mt-10 inline-flex h-12 w-full items-center justify-center rounded-xl bg-emerald-900 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-950"
            >
              Download App
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
