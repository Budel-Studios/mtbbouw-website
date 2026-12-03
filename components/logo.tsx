/**
 * MTB Bouw beeldmerk — de T uit het officiële logo, in de minimalistische
 * huisstijl hertekend met een vloeiend verloop lime → hemelsblauw → navy
 * (dezelfde drie merkkleuren als het origineel, zonder harde vlakken).
 *
 * De gradient-id is per plek uniek (uid) zodat header, footer en andere
 * instanties elkaar niet in de weg zitten.
 *
 * Het volledige logo mét woordmerk staat ook als bestand in
 * /public/images/brand/logo-full.svg en logo-full.png (schema.org, e-mail, social).
 */
const LIME = "#ABE000";
const SKY = "#00AEF7";
const NAVY = "#003384";

/** De T uit het officiële logo (100 hoog). */
const T_D =
  "M12.96 0 L86.32 0 L100.49 22 L62.5 22 L62.5 85 L49.84 100 L37.08 85 L37.08 22 L0 22 Z";

export function LogoMark({
  className,
  uid = "mtb",
}: {
  className?: string;
  uid?: string;
}) {
  const gradientId = `mtb-g-${uid}`;
  return (
    <svg
      viewBox="0 0 100.49 100"
      className={className}
      role="img"
      aria-label="MTB Bouw"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={LIME} />
          <stop offset="0.45" stopColor={SKY} />
          <stop offset="0.85" stopColor={NAVY} />
        </linearGradient>
      </defs>
      <path d={T_D} fill={`url(#${gradientId})`} />
    </svg>
  );
}

/**
 * Woordmerk "MTB BOUW" in de technical sans van het logo (vector, geen
 * webfont), in eenheden waarin de T 100 hoog is. Bovenkant letters = onderkant
 * dwarsbalk van de T.
 */
const WORDMARK_D =
  "M121.92 62.92 L121.92 36.93 L130.80 57.25 L136.20 57.25 L145.08 36.93 L145.08 62.92 L152.80 62.92 L152.80 22.00 L145.08 22.00 L133.50 48.51 L121.92 22.00 L114.20 22.00 L114.20 62.92ZM189.34 22.00 L157.43 22.00 L157.43 28.69 L169.53 28.69 L169.53 62.92 L177.25 62.92 L177.25 28.69 L189.34 28.69ZM222.28 42.46 L224.60 40.14 L224.60 28.18 L218.42 22.00 L193.97 22.00 L193.97 62.92 L219.96 62.92 L226.14 56.74 L226.14 46.32ZM201.69 39.24 L201.69 28.69 L215.33 28.69 L216.88 30.23 L216.88 37.70 L215.33 39.24ZM216.88 56.23 L201.69 56.23 L201.69 45.67 L216.88 45.67 L218.42 47.22 L218.42 54.68ZM276.06 42.46 L278.38 40.14 L278.38 28.18 L272.20 22.00 L247.76 22.00 L247.76 62.92 L273.75 62.92 L279.92 56.74 L279.92 46.32ZM255.48 39.24 L255.48 28.69 L269.12 28.69 L270.66 30.23 L270.66 37.70 L269.12 39.24ZM270.66 56.23 L255.48 56.23 L255.48 45.67 L270.66 45.67 L272.20 47.22 L272.20 54.68ZM312.09 62.92 L318.78 56.23 L318.78 28.69 L312.09 22.00 L292.02 22.00 L285.33 28.69 L285.33 56.23 L292.02 62.92ZM309.26 55.97 L294.85 55.97 L293.05 54.17 L293.05 30.75 L294.85 28.95 L309.26 28.95 L311.06 30.75 L311.06 54.17ZM349.92 62.92 L356.35 56.48 L356.35 22.00 L348.63 22.00 L348.63 53.91 L346.57 55.97 L333.96 55.97 L331.90 53.91 L331.90 22.00 L324.18 22.00 L324.18 56.48 L330.62 62.92ZM377.83 62.92 L385.43 35.79 L393.03 62.92 L401.13 62.92 L409.62 22.00 L401.90 22.00 L396.09 49.97 L388.26 22.00 L382.60 22.00 L374.77 49.97 L368.96 22.00 L361.24 22.00 L369.73 62.92Z";
const LOCKUP_WIDTH = 409.62;

/**
 * Volledig logo: beeldmerk + woordmerk, exact zoals het officiële logo
 * (public/images/brand/logo-full.svg). `tone="light"` voor gebruik op navy of
 * donkere vlakken.
 */
export function Logo({
  uid = "logo",
  tone = "dark",
  className = "",
}: {
  uid?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const gradientId = `mtb-g-${uid}`;
  return (
    <svg
      viewBox={`0 0 ${LOCKUP_WIDTH} 100`}
      className={`h-8 w-auto shrink-0 ${
        tone === "light" ? "text-white" : "text-ink"
      } ${className}`.trim()}
      role="img"
      aria-label="MTB Bouw"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor={LIME} />
          <stop offset="0.45" stopColor={SKY} />
          <stop offset="0.85" stopColor={NAVY} />
        </linearGradient>
      </defs>
      <path d={T_D} fill={`url(#${gradientId})`} />
      <path d={WORDMARK_D} fill="currentColor" />
    </svg>
  );
}
