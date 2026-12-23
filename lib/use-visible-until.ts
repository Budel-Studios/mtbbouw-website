"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Voor tijdelijke onderdelen. De pagina's zijn statisch, dus de einddatum
 * wordt in de browser gecontroleerd: daarna verdwijnt het onderdeel zonder
 * nieuwe deploy.
 */
export function useVisibleUntil(until: string) {
  return useSyncExternalStore(
    subscribe,
    () => Date.now() < Date.parse(until),
    () => true
  );
}
