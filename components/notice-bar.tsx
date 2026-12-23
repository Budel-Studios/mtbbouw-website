"use client";

import { notice } from "@/lib/notice";
import { useVisibleUntil } from "@/lib/use-visible-until";

/**
 * Tijdelijke melding onder het hoofdmenu, op elke pagina, tot `notice.until`.
 */
export function NoticeBar() {
  if (!useVisibleUntil(notice.until)) return null;

  return (
    <aside aria-label="Mededeling" className="bg-navy text-white">
      <p className="container-page py-3 text-sm leading-relaxed md:text-center md:text-base">
        <strong>{notice.title}</strong> {notice.text}{" "}
        <a
          href={`tel:${notice.phoneHref}`}
          className="whitespace-nowrap font-bold underline underline-offset-4"
        >
          {notice.phone}
        </a>
        .
      </p>
    </aside>
  );
}
