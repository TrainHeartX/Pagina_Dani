/**
 * Immersive Motion Engine — Design Tokens & Constants
 * Centralized animation configuration for the entire application.
 */

// ─── Spring Physics Presets ───────────────────────────────────────────────────
export const SPRINGS = {
  /** Ultra-responsive: buttons, toggles, micro-interactions */
  snappy:   { stiffness: 500, damping: 30, mass: 0.8 },
  /** Default for most UI transitions */
  gentle:   { stiffness: 200, damping: 26, mass: 1 },
  /** Playful: badges, floating elements, success states */
  bouncy:   { stiffness: 300, damping: 15, mass: 1 },
  /** Heavy/precise: modals, drawers, page-level transitions */
  stiff:    { stiffness: 400, damping: 40, mass: 1.2 },
  /** Magnetic: cursor tracking, element attraction */
  magnetic: { stiffness: 350, damping: 28, mass: 0.6 },
  /** Slow cinematic: hero section entrance, scroll-linked */
  cinematic:{ stiffness: 120, damping: 20, mass: 1.5 },
};

// ─── Easing Functions ─────────────────────────────────────────────────────────
export const EASINGS = {
  /** Smooth deceleration — primary ease for most animations */
  outExpo:  [0.16, 1, 0.3, 1],
  /** Circular deceleration — feels organic and natural */
  outCirc:  [0, 0.55, 0.45, 1],
  /** Acceleration — for exit animations */
  inExpo:   [0.7, 0, 0.84, 0],
  /** Symmetric — hover states, subtle transitions */
  inOutCubic: [0.65, 0, 0.35, 1],
  /** Sharp snap — quick micro-interactions */
  outBack:  [0.34, 1.56, 0.64, 1],
  /** Elastic feel without spring — CSS-compatible bounce */
  outElastic: [0.22, 1.36, 0.36, 1],
};

// CSS-compatible easing strings
export const CSS_EASINGS = {
  outExpo:     'cubic-bezier(0.16, 1, 0.3, 1)',
  outCirc:     'cubic-bezier(0, 0.55, 0.45, 1)',
  inExpo:      'cubic-bezier(0.7, 0, 0.84, 0)',
  inOutCubic:  'cubic-bezier(0.65, 0, 0.35, 1)',
  outBack:     'cubic-bezier(0.34, 1.56, 0.64, 1)',
};

// ─── Duration Presets ─────────────────────────────────────────────────────────
export const DURATIONS = {
  instant:   0.1,    // 100ms — micro-feedback
  fast:      0.2,    // 200ms — button states, toggles
  normal:    0.4,    // 400ms — default transitions
  slow:      0.7,    // 700ms — section reveals, layout shifts
  cinematic: 1.2,    // 1200ms — hero entrances, page transitions
  glacial:   2.0,    // 2000ms — ambient background, particle drift
};

// ─── Stagger Presets ──────────────────────────────────────────────────────────
export const STAGGERS = {
  /** Fast cascade for grid items */
  fast:     0.04,
  /** Standard stagger for list items */
  normal:   0.08,
  /** Dramatic reveal for hero elements */
  dramatic: 0.15,
  /** Slow orchestrated entrance */
  cinematic: 0.25,
};

// ─── Scroll Animation Variants ───────────────────────────────────────────────
export const SCROLL_VARIANTS = {
  fadeUp: {
    hidden:  { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeScale: {
    hidden:  { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
  slideLeft: {
    hidden:  { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden:  { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  clipReveal: {
    hidden:  { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
    visible: { opacity: 1, clipPath: 'inset(0% 0 0 0)' },
  },
  scaleRotate: {
    hidden:  { opacity: 0, scale: 0.8, rotate: -3 },
    visible: { opacity: 1, scale: 1, rotate: 0 },
  },
};

// ─── Viewport / IntersectionObserver Thresholds ──────────────────────────────
export const VIEWPORT = {
  /** Trigger when 15% visible — good for large sections */
  section:  { once: true, amount: 0.15 },
  /** Trigger when 25% visible — for cards and smaller elements */
  card:     { once: true, amount: 0.25 },
  /** Trigger when any part is visible — for text reveals */
  any:      { once: true, amount: 0.05 },
  /** Continuous — re-triggers on every viewport entry (use sparingly) */
  continuous: { once: false, amount: 0.2 },
};

// ─── Breakpoints ─────────────────────────────────────────────────────────────
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
};

// ─── Particle Configuration ──────────────────────────────────────────────────
export const PARTICLES = {
  desktop: { count: 40, connectionRadius: 120, maxFPS: 30 },
  mobile:  { count: 15, connectionRadius: 80, maxFPS: 20 },
};

// ─── Cursor Configuration ────────────────────────────────────────────────────
export const CURSOR = {
  trailLength: 6,
  outerSize: 36,
  innerSize: 8,
  magneticRadius: 150,
  contextLabels: {
    button: 'Ver',
    link: 'Abrir',
    cart: 'Agregar',
    drag: 'Arrastrar',
    image: 'Ampliar',
  },
};
