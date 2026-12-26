/** Luminous Daylight Vietnamese Silk & Giấy Dó Editorial Palette for ep-001.
 * Bright, airy, museum-grade historical illustration colors:
 *  - Warm Giấy Dó ivory & sunlit sky background (#FAF3E3 -> #EFE0C4)
 *  - Deep Ink Espresso (#231811) for crisp dark-on-light typography
 *  - Vermilion Seal Red (#C23426) = Phép Vua / Triều đình
 *  - Jade Bamboo Green (#2E6B4B) = Lệ Làng / Cộng đồng
 *  - Sunlit Imperial Gold (#C58318) = Milestones, balance, verified figures
 */
export const EP001_PALETTE = {
  bgLight: "#FAF3E3",
  bgSkyTop: "#FDF8EC",
  bgSkyMid: "#F5E8CE",
  bgSkyBottom: "#EBD7B4",
  bgCard: "rgba(255, 251, 242, 0.90)",
  bgCardWarm: "rgba(246, 234, 210, 0.94)",

  inkDark: "#231811",
  inkMid: "#4A3828",
  inkMuted: "#6F5B47",

  imperial: "#C23426",
  imperialBright: "#D94232",
  imperialDark: "#871E14",
  imperialSoft: "rgba(194, 52, 38, 0.12)",
  imperialGlow: "rgba(194, 52, 38, 0.24)",

  village: "#2E6B4B",
  villageBright: "#3D855F",
  villageDark: "#1D4731",
  villageSoft: "rgba(46, 107, 75, 0.13)",
  villageGlow: "rgba(46, 107, 75, 0.24)",

  gold: "#C58318",
  goldBright: "#E0A12E",
  goldMuted: "#9A6414",
  goldSoft: "rgba(197, 131, 24, 0.14)",
  goldGlow: "rgba(224, 161, 46, 0.28)",

  parchment: "#FFFBF2",
  parchmentSoft: "#F3E7CE",
  borderSoft: "rgba(154, 100, 20, 0.26)",
  borderStrong: "rgba(154, 100, 20, 0.55)",

  fontDisplay: "'Playfair Display', Georgia, serif",
  fontBody: "'Be Vietnam Pro', system-ui, -apple-system, sans-serif",
} as const;

export interface SubtitleItem {
  text: string;
  startSec: number;
  endSec: number;
}
