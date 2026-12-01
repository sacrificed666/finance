// How long a new theme takes to cover the page
const SPREAD_MS = 700;

// Where the circle starts: the control that holds the focus, else the top centre
const origin = (): { x: number; y: number } => {
  const from = document.activeElement?.getBoundingClientRect();
  if (!from || from.width === 0) return { x: window.innerWidth / 2, y: 0 };
  return { x: from.left + from.width / 2, y: from.top + from.height / 2 };
};

// Paints a theme change as a circle that spreads from the picker, or at once
export const themeSpread = (change: () => void): void => {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || typeof document.startViewTransition !== "function") {
    change();
    return;
  }
  const { x, y } = origin();
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const spread = document.startViewTransition(change);
  void spread.ready.then(() => {
    document.documentElement.animate(
      {
        clipPath: [
          `circle(0px at ${String(x)}px ${String(y)}px)`,
          `circle(${String(radius)}px at ${String(x)}px ${String(y)}px)`,
        ],
      },
      { duration: SPREAD_MS, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
};
