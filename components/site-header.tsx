"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Ticker } from "./ticker";

const NAV = [
  { label: "COMPOUNDS", href: "/products/bpc-157" },
  { label: "PROTOCOL", href: "/#protocol" },
  { label: "COMPLIANCE", href: "/#compliance" },
  { label: "ABOUT", href: "/#about" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-sm">
      <Ticker />
      <div className="border-b border-line bg-ink/85">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:px-8">
          {/* Initials mark */}
          <Link href="/" className="flex items-center gap-3" aria-label="Standard Protocol Sciences — home">
            <Image
              src="/logos/SPS-Initials-Logo-offwhite.svg"
              alt="Standard Protocol Sciences"
              width={56}
              height={45}
              className="h-10 w-auto"
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 lg:flex">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="kicker link-underline text-bone-dim transition-colors hover:text-bone"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Utility */}
          <div className="flex items-center gap-5">
            <button
              aria-label="Search"
              className="hidden text-bone-dim transition-colors hover:text-bone sm:block"
            >
              <SearchIcon />
            </button>
            <Link
              href="/products/bpc-157"
              className="mono flex items-center gap-2 text-[0.7rem] tracking-[0.2em] text-bone transition-colors hover:text-od-bright"
            >
              <CartIcon />
              <span className="hidden sm:inline">CART</span>
              <span className="border border-line-strong px-1.5 py-0.5 text-[0.6rem] text-bone-dim">
                00
              </span>
            </Link>
            <button
              aria-label="Menu"
              className="text-bone lg:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <nav className="border-t border-line bg-ink px-5 py-4 lg:hidden">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="kicker block border-b border-line py-3 text-bone-dim last:border-0 hover:text-bone"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" strokeLinecap="round" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M4 5h2l1.5 11h10L20 8H7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="20" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="17" cy="20" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
      ) : (
        <>
          <path d="M3 7h18M3 12h18M3 17h18" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
