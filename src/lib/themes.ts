// Color-scheme presets — the data-driven layer over the shadcn token contract in
// src/index.css. Each preset ships a COMPLETE light AND dark token set (every
// `--*` color var, as an HSL triplet "H S% L%" so it drops straight into the
// existing `hsl(var(--token))` contract). `applyPreset` writes them onto
// document.documentElement, so switching a preset reskins the whole app — nav,
// cards, code viewer, and the reveal.js decks — in the active mode.
//
// The default preset ("daax") is value-identical to the tokens inlined in
// index.css, so the out-of-the-box look is unchanged. The others are ported from
// the NovaBrain preset system (WCAG-AA-tuned light/dark pairs).

export type ThemeTokens = {
  background: string; foreground: string;
  card: string; cardForeground: string;
  popover: string; popoverForeground: string;
  primary: string; primaryForeground: string;
  secondary: string; secondaryForeground: string;
  muted: string; mutedForeground: string;
  accent: string; accentForeground: string;
  destructive: string; destructiveForeground: string;
  border: string; input: string; ring: string;
  chart1: string; chart2: string; chart3: string; chart4: string; chart5: string;
};

export type ThemePreset = {
  id: string;
  name: string;
  description: string;
  radius: string;
  light: ThemeTokens;
  dark: ThemeTokens;
};

const CHARTS = {
  chart1: "220 70% 50%", chart2: "160 60% 45%", chart3: "30 80% 55%",
  chart4: "280 65% 60%", chart5: "340 75% 55%",
};

// Default — the current daax neutral look (matches index.css exactly).
const daax: ThemePreset = {
  id: "daax",
  name: "Daax",
  description: "The signature daax look — neutral greyscale, high contrast.",
  radius: "0.5rem",
  light: {
    background: "0 0% 100%", foreground: "0 0% 3.9%",
    card: "0 0% 100%", cardForeground: "0 0% 3.9%",
    popover: "0 0% 100%", popoverForeground: "0 0% 3.9%",
    primary: "0 0% 9%", primaryForeground: "0 0% 98%",
    secondary: "0 0% 96.1%", secondaryForeground: "0 0% 9%",
    muted: "0 0% 96.1%", mutedForeground: "0 0% 45.1%",
    accent: "0 0% 96.1%", accentForeground: "0 0% 9%",
    destructive: "0 84.2% 60.2%", destructiveForeground: "0 0% 98%",
    border: "0 0% 89.8%", input: "0 0% 89.8%", ring: "0 0% 3.9%",
    ...CHARTS,
  },
  dark: {
    background: "0 0% 3.9%", foreground: "0 0% 98%",
    card: "0 0% 3.9%", cardForeground: "0 0% 98%",
    popover: "0 0% 3.9%", popoverForeground: "0 0% 98%",
    primary: "0 0% 98%", primaryForeground: "0 0% 9%",
    secondary: "0 0% 14.9%", secondaryForeground: "0 0% 98%",
    muted: "0 0% 14.9%", mutedForeground: "0 0% 63.9%",
    accent: "0 0% 14.9%", accentForeground: "0 0% 98%",
    destructive: "0 62.8% 30.6%", destructiveForeground: "0 0% 98%",
    border: "0 0% 14.9%", input: "0 0% 14.9%", ring: "0 0% 83.1%",
    ...CHARTS,
  },
};

// Midnight — navy / cobalt / cyan / lime (NovaBrain "Novacore Corporate").
const midnight: ThemePreset = {
  id: "midnight",
  name: "Midnight",
  description: "Deep and confident — navy, cobalt, cyan and lime over a clean ground.",
  radius: "0.5rem",
  light: {
    background: "204 33% 99%", foreground: "201 80% 11%",
    card: "0 0% 100%", cardForeground: "201 80% 11%",
    popover: "0 0% 100%", popoverForeground: "201 80% 11%",
    primary: "214 60% 38%", primaryForeground: "0 0% 100%",
    secondary: "204 30% 93%", secondaryForeground: "201 70% 16%",
    muted: "204 28% 95%", mutedForeground: "204 18% 35%",
    accent: "195 75% 90%", accentForeground: "201 85% 18%",
    destructive: "0 72% 42%", destructiveForeground: "0 0% 100%",
    border: "204 22% 87%", input: "204 22% 85%", ring: "214 60% 38%",
    chart1: "214 60% 42%", chart2: "195 86% 44%", chart3: "81 57% 38%",
    chart4: "201 100% 22%", chart5: "174 60% 32%",
  },
  dark: {
    background: "203 55% 7%", foreground: "204 30% 95%",
    card: "203 45% 10%", cardForeground: "204 30% 95%",
    popover: "203 50% 9%", popoverForeground: "204 30% 95%",
    primary: "198 85% 58%", primaryForeground: "203 80% 8%",
    secondary: "203 33% 17%", secondaryForeground: "204 30% 93%",
    muted: "203 30% 15%", mutedForeground: "204 22% 68%",
    accent: "203 45% 20%", accentForeground: "198 85% 78%",
    destructive: "0 62% 45%", destructiveForeground: "0 0% 100%",
    border: "203 28% 19%", input: "203 28% 21%", ring: "198 85% 58%",
    chart1: "198 85% 58%", chart2: "195 86% 60%", chart3: "81 57% 55%",
    chart4: "204 60% 45%", chart5: "174 55% 50%",
  },
};

// Editorial — teal / amber over off-white paper (NovaBrain "NovaPrime Editorial").
const editorial: ThemePreset = {
  id: "editorial",
  name: "Editorial",
  description: "Warm editorial — teal and amber over off-white paper.",
  radius: "0.375rem",
  light: {
    background: "45 22% 96%", foreground: "180 25% 12%",
    card: "45 30% 99%", cardForeground: "180 25% 12%",
    popover: "45 30% 99%", popoverForeground: "180 25% 12%",
    primary: "174 100% 21%", primaryForeground: "45 30% 97%",
    secondary: "45 20% 90%", secondaryForeground: "180 30% 18%",
    muted: "45 18% 91%", mutedForeground: "180 12% 34%",
    accent: "32 80% 88%", accentForeground: "32 95% 28%",
    destructive: "0 72% 42%", destructiveForeground: "0 0% 100%",
    border: "45 18% 84%", input: "45 18% 82%", ring: "174 100% 21%",
    chart1: "174 100% 26%", chart2: "32 95% 40%", chart3: "210 60% 40%",
    chart4: "15 65% 42%", chart5: "180 25% 30%",
  },
  dark: {
    background: "180 24% 7%", foreground: "45 24% 92%",
    card: "180 20% 10%", cardForeground: "45 24% 92%",
    popover: "180 22% 9%", popoverForeground: "45 24% 92%",
    primary: "172 65% 48%", primaryForeground: "180 40% 8%",
    secondary: "180 16% 17%", secondaryForeground: "45 24% 90%",
    muted: "180 14% 15%", mutedForeground: "45 14% 66%",
    accent: "32 45% 22%", accentForeground: "32 90% 70%",
    destructive: "0 62% 45%", destructiveForeground: "0 0% 100%",
    border: "180 14% 19%", input: "180 14% 21%", ring: "172 65% 48%",
    chart1: "172 65% 50%", chart2: "32 90% 58%", chart3: "210 70% 60%",
    chart4: "15 70% 58%", chart5: "45 24% 70%",
  },
};

// Paper — warm paper with a teal/blue/amber/coral/purple family (NovaBrain "Skills Paper").
const paper: ThemePreset = {
  id: "paper",
  name: "Paper",
  description: "Warm paper with a teal, blue, amber, coral and purple accent family.",
  radius: "0.5rem",
  light: {
    background: "48 24% 96%", foreground: "30 18% 14%",
    card: "48 30% 99%", cardForeground: "30 18% 14%",
    popover: "48 30% 99%", popoverForeground: "30 18% 14%",
    primary: "161 69% 30%", primaryForeground: "48 30% 97%",
    secondary: "48 20% 90%", secondaryForeground: "30 22% 20%",
    muted: "48 18% 91%", mutedForeground: "30 12% 36%",
    accent: "161 50% 88%", accentForeground: "161 70% 24%",
    destructive: "0 72% 42%", destructiveForeground: "0 0% 100%",
    border: "48 18% 84%", input: "48 18% 82%", ring: "161 69% 30%",
    chart1: "161 69% 34%", chart2: "210 75% 37%", chart3: "35 78% 38%",
    chart4: "15 68% 36%", chart5: "245 43% 50%",
  },
  dark: {
    background: "30 16% 8%", foreground: "48 22% 92%",
    card: "30 14% 11%", cardForeground: "48 22% 92%",
    popover: "30 16% 10%", popoverForeground: "48 22% 92%",
    primary: "161 60% 46%", primaryForeground: "161 45% 8%",
    secondary: "30 12% 18%", secondaryForeground: "48 22% 90%",
    muted: "30 10% 16%", mutedForeground: "48 12% 66%",
    accent: "161 35% 22%", accentForeground: "161 70% 70%",
    destructive: "0 62% 45%", destructiveForeground: "0 0% 100%",
    border: "30 12% 20%", input: "30 12% 22%", ring: "161 60% 46%",
    chart1: "161 60% 50%", chart2: "210 75% 62%", chart3: "35 80% 58%",
    chart4: "15 70% 58%", chart5: "245 60% 70%",
  },
};

// Warm — cream / deep-blue / terracotta (NovaBrain "HabPro Warm").
const warm: ThemePreset = {
  id: "warm",
  name: "Warm",
  description: "Warm cream ground — deep blue with a terracotta accent.",
  radius: "0.625rem",
  light: {
    background: "43 28% 95%", foreground: "229 30% 16%",
    card: "40 30% 98%", cardForeground: "229 30% 16%",
    popover: "40 30% 98%", popoverForeground: "229 30% 16%",
    primary: "229 58% 32%", primaryForeground: "43 40% 96%",
    secondary: "40 24% 90%", secondaryForeground: "229 40% 22%",
    muted: "40 22% 91%", mutedForeground: "229 14% 38%",
    accent: "15 70% 90%", accentForeground: "15 65% 30%",
    destructive: "0 72% 42%", destructiveForeground: "0 0% 100%",
    border: "40 20% 84%", input: "40 20% 82%", ring: "229 58% 32%",
    chart1: "229 58% 38%", chart2: "15 64% 48%", chart3: "207 87% 38%",
    chart4: "32 70% 42%", chart5: "229 30% 60%",
  },
  dark: {
    background: "229 24% 10%", foreground: "43 28% 92%",
    card: "229 22% 13%", cardForeground: "43 28% 92%",
    popover: "229 24% 12%", popoverForeground: "43 28% 92%",
    primary: "217 75% 64%", primaryForeground: "229 40% 10%",
    secondary: "229 18% 20%", secondaryForeground: "43 28% 90%",
    muted: "229 16% 18%", mutedForeground: "40 16% 66%",
    accent: "15 40% 24%", accentForeground: "15 75% 76%",
    destructive: "0 62% 45%", destructiveForeground: "0 0% 100%",
    border: "229 16% 22%", input: "229 16% 24%", ring: "217 75% 64%",
    chart1: "217 75% 64%", chart2: "15 70% 62%", chart3: "207 80% 60%",
    chart4: "32 75% 58%", chart5: "43 30% 70%",
  },
};

export const PRESETS: ThemePreset[] = [daax, midnight, editorial, paper, warm];
export const DEFAULT_PRESET = daax;

const PRESET_MAP: Record<string, ThemePreset> = Object.fromEntries(
  PRESETS.map((p) => [p.id, p]),
);

export function resolvePreset(id: string | undefined | null): ThemePreset {
  return (
    (id &&
      Object.prototype.hasOwnProperty.call(PRESET_MAP, id) &&
      PRESET_MAP[id]) ||
    DEFAULT_PRESET
  );
}

const VAR: Record<keyof ThemeTokens, string> = {
  background: "--background", foreground: "--foreground",
  card: "--card", cardForeground: "--card-foreground",
  popover: "--popover", popoverForeground: "--popover-foreground",
  primary: "--primary", primaryForeground: "--primary-foreground",
  secondary: "--secondary", secondaryForeground: "--secondary-foreground",
  muted: "--muted", mutedForeground: "--muted-foreground",
  accent: "--accent", accentForeground: "--accent-foreground",
  destructive: "--destructive", destructiveForeground: "--destructive-foreground",
  border: "--border", input: "--input", ring: "--ring",
  chart1: "--chart-1", chart2: "--chart-2", chart3: "--chart-3",
  chart4: "--chart-4", chart5: "--chart-5",
};

/** Write every color token (for the active mode) + radius onto <html>. */
export function applyPreset(preset: ThemePreset, dark: boolean) {
  const t = dark ? preset.dark : preset.light;
  const root = document.documentElement.style;
  for (const k of Object.keys(t) as (keyof ThemeTokens)[]) {
    root.setProperty(VAR[k], t[k]);
  }
  root.setProperty("--radius", preset.radius);
}
