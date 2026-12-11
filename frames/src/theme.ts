// Mirrors design/STYLE.md
export const C = {
  ink: "#0B1020", panel: "#131A33", line: "#26304F", text: "#F4F6FB", mist: "#9AA4C2",
  alarm: "#FF3B4E", amber: "#FFB020", signal: "#2EE6A6",
};
export const FONT_HEAD = '"Space Grotesk", sans-serif';
export const FONT_BODY = "Inter, sans-serif";
// Easing from STYLE.md section 5
export const EASE = {
  out: [0.16, 1, 0.3, 1] as const,
  in: [0.7, 0, 0.84, 0] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  snap: [0.34, 1.56, 0.64, 1] as const,
};
