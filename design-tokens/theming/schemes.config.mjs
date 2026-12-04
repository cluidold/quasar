// The five example color schemes. Only hue (h, OKLCH degrees) and chroma
// (C) are chosen by hand; lightness is solved per mode by build.mjs so that
// every pairing meets the contrast targets in TARGETS.

export const ROLES = [ 'primary', 'secondary', 'accent', 'positive', 'negative', 'info', 'warning' ]

// WCAG 2.2 AA is the legal baseline (EN 301 549 / EAA, ADA); APCA (WCAG 3
// draft) is required on top, because WCAG 2 overrates contrast in dark mode.
export const TARGETS = {
  // body text on page and surface: AAA + APCA "body text"
  text: { wcag: 7, apca: 90 },
  // secondary text, brand colors used as text/icons (text-primary, flat and
  // outline buttons, links) and labels on brand fills (QBtn, QBadge, QChip)
  ui: { wcag: 4.5, apca: 60 },
  // non-text UI (borders of inputs, outline buttons, focus): WCAG 1.4.11
  nonText: { wcag: 3, apca: 45 }
}

// A role may name an `exact` brand color (hex), used unchanged where it
// meets the targets: the M3 dark-mode primary and light-mode
// primary-container (md3/schemes.mjs fails otherwise) and the MD2 dark-mode
// tone (build.mjs falls back to the nearest passing tone and says so).
// Light mode derives a darker tone of the same hue (h / C should match it).

export const SCHEMES = [
  {
    id: 'classic',
    name: 'Quasar Classic',
    description: 'Quasar\'s own hues (blue / teal / purple), tuned to pass the contrast targets.',
    neutral: { h: 255, C: 0.012 },
    roles: {
      primary: { h: 257, C: 0.17 },
      secondary: { h: 182, C: 0.11 },
      accent: { h: 318, C: 0.2 },
      positive: { h: 145, C: 0.17 },
      negative: { h: 25, C: 0.21 },
      info: { h: 220, C: 0.12 },
      warning: { h: 75, C: 0.16 }
    }
  },
  {
    id: 'ocean',
    name: 'Ocean',
    description: 'Cool teal primary with deep-sea blue and coral accents.',
    neutral: { h: 220, C: 0.015 },
    roles: {
      primary: { h: 205, C: 0.13 },
      secondary: { h: 240, C: 0.12 },
      accent: { h: 30, C: 0.16 },
      positive: { h: 160, C: 0.15 },
      negative: { h: 18, C: 0.2 },
      info: { h: 230, C: 0.13 },
      warning: { h: 70, C: 0.15 }
    }
  },
  {
    id: 'forest',
    name: 'Forest',
    description: 'Earthy green primary with moss and terracotta; warm-tinted neutrals.',
    neutral: { h: 130, C: 0.01 },
    roles: {
      primary: { h: 155, C: 0.13 },
      secondary: { h: 115, C: 0.09 },
      accent: { h: 45, C: 0.13 },
      positive: { h: 140, C: 0.17 },
      negative: { h: 25, C: 0.19 },
      info: { h: 220, C: 0.1 },
      warning: { h: 80, C: 0.15 }
    }
  },
  {
    id: 'berry',
    name: 'Berry',
    description: 'Violet primary with magenta and teal accents.',
    neutral: { h: 310, C: 0.012 },
    roles: {
      primary: { h: 295, C: 0.19 },
      secondary: { h: 350, C: 0.17 },
      accent: { h: 190, C: 0.12 },
      positive: { h: 150, C: 0.15 },
      negative: { h: 22, C: 0.2 },
      info: { h: 245, C: 0.13 },
      warning: { h: 75, C: 0.15 }
    }
  },
  {
    id: 'graphite',
    name: 'Graphite',
    description: 'Near-monochrome slate primary with a single orange accent, for data-dense apps.',
    neutral: { h: 260, C: 0.008 },
    roles: {
      primary: { h: 260, C: 0.04 },
      secondary: { h: 250, C: 0.08 },
      accent: { h: 50, C: 0.17 },
      positive: { h: 150, C: 0.14 },
      negative: { h: 25, C: 0.19 },
      info: { h: 235, C: 0.11 },
      warning: { h: 75, C: 0.15 }
    }
  },
  {
    id: 'gold',
    name: 'Noir Gold',
    description: 'Black and graphite grays with a single gold (#cca862) brand color.',
    neutral: { h: 83, C: 0.004 },
    roles: {
      // #cca862 = oklch(0.749 0.098 82.9)
      primary: { h: 83, C: 0.098, exact: '#cca862' },
      secondary: { h: 83, C: 0.022 },
      accent: { h: 95, C: 0.06 },
      positive: { h: 145, C: 0.1 },
      negative: { h: 25, C: 0.16 },
      info: { h: 235, C: 0.08 },
      warning: { h: 55, C: 0.14 }
    }
  }
]
