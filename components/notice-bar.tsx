"use client";

import { useSyncExternalStore } from "react";
import { notice } from "@/lib/notice";

const subscribe = () => () => {};
const isActive = () => Date.now() < Date.parse(notice.until);

/**
 * Tijdelijke melding onder het hoofdmenu, op elke pagina. De pagina's zijn
 * statisch, dus de einddatum wordt in de browser gecontroleerd: na
 * `notice.until` verdwijnt de balk zonder nieuwe deploy.
 */
export function NoticeBar() {
  const active = useSyncExternalStore(subscribe, isActive, () => true);
  if (!active) return null;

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
