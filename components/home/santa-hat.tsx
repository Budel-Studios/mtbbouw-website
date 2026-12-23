"use client";

import { useVisibleUntil } from "@/lib/use-visible-until";

/** Kerstmuts op de o van "Bouwen" in de hero-kop; schaalt mee met de lettergrootte. */
export function SantaHat() {
  // Tot en met tweede kerstdag.
  if (!useVisibleUntil("2026-12-27T00:00:00+01:00")) return null;

  return (
    <svg
      viewBox="0 0 120 90"
      aria-hidden="true"
      className="pointer-events-none absolute left-[0.65em] top-[0.005em] w-[0.52em] -rotate-6"
    >
      <path d="M20 68C24 34 46 8 74 8c20 0 32 16 34 40-8-12-16-16-24-15 8 10 12 22 13 35Z" fill="#d3222a" />
      <path d="M84 33c8 10 12 22 13 35H80c1-14-1-26-6-36 3-1 7-1 10 1Z" fill="#a8161d" />
      <rect x="10" y="62" width="96" height="20" rx="10" fill="#fff" />
      <circle cx="108" cy="52" r="11" fill="#fff" />
    </svg>
  );
}
