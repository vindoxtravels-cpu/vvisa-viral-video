import React from "react";
import { Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, EASE, FONT_BODY, FONT_HEAD } from "./theme";

type Bez = readonly [number, number, number, number];
export const ease = (f: number, from: number, to: number, a = 0, b = 1, bez: Bez = EASE.out) =>
  interpolate(f, [from, to], [a, b], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.bezier(bez[0], bez[1], bez[2], bez[3]),
  });

export const Fonts = () => (
  <style>{`
@font-face{font-family:"Space Grotesk";src:url("${staticFile("fonts/SpaceGrotesk-Variable.ttf")}");font-weight:300 700}
@font-face{font-family:"Inter";src:url("${staticFile("fonts/Inter-Variable.ttf")}");font-weight:100 900}`}</style>
);

/** Ink background, drifting 120 px grid and an accent glow: keeps motion alive for the full 3 s. */
export const Background: React.FC<{ accent: string; glowX?: string }> = ({ accent, glowX = "75%" }) => {
  const f = useCurrentFrame();
  const drift = (f / 90) * 20;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: C.ink }} />
      <div style={{
        position: "absolute", inset: 0, opacity: 0.28,
        backgroundImage: `linear-gradient(${C.line} 1px,transparent 1px),linear-gradient(90deg,${C.line} 1px,transparent 1px)`,
        backgroundSize: "120px 120px", backgroundPosition: `${-drift}px ${-drift}px`,
        WebkitMaskImage: `radial-gradient(ellipse at ${glowX} 50%,#000 10%,transparent 75%)`,
      }} />
      <div style={{
        position: "absolute", left: `calc(${glowX} - 500px)`, top: 40, width: 1000, height: 1000, borderRadius: "50%",
        background: `radial-gradient(circle, ${accent}47, transparent 65%)`,
      }} />
    </>
  );
};

export const Kicker: React.FC<{ text: string; color?: string }> = ({ text, color = C.amber }) => {
  const f = useCurrentFrame();
  const o = ease(f, 0, 10);
  return (
    <div style={{ position: "absolute", left: 80, top: 80, opacity: o }}>
      <div style={{ width: 240, height: 12, background: `repeating-linear-gradient(135deg,${C.alarm} 0 24px,${C.ink} 24px 48px)` }} />
      <div style={{ marginTop: 14, font: `600 34px ${FONT_HEAD}`, letterSpacing: "0.22em", color, textTransform: "uppercase" }}>{text}</div>
    </div>
  );
};

/** Headline: words enter staggered; words in `hl` are coloured. */
export const Headline: React.FC<{
  text: string; size?: number; x: number; y: number; w: number; hl?: string[]; hlColor?: string; delay?: number; align?: "left" | "center";
}> = ({ text, size = 120, x, y, w, hl = [], hlColor = C.alarm, delay = 0, align = "left" }) => {
  const f = useCurrentFrame();
  const words = text.split(" ");
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, font: `700 ${size}px/1.05 ${FONT_HEAD}`, letterSpacing: "-0.025em", textAlign: align, color: C.text }}>
      {words.map((wd, i) => {
        const t = ease(f, delay + i * 3, delay + i * 3 + 14);
        const clean = wd.replace(/[^A-Za-z0-9-]/g, "");
        return (
          <span key={i} style={{ display: "inline-block", marginRight: "0.28em", opacity: t, transform: `translateY(${(1 - t) * 40}px)`, color: hl.includes(clean) ? hlColor : C.text }}>{wd}</span>
        );
      })}
    </div>
  );
};

export const Label: React.FC<{ text: string; x: number; y: number; size?: number; color?: string; delay?: number; w?: number; align?: "left" | "center" }> = ({ text, x, y, size = 34, color = C.mist, delay = 0, w, align = "left" }) => {
  const f = useCurrentFrame();
  return <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: align, opacity: ease(f, delay, delay + 12), font: `600 ${size}px ${FONT_HEAD}`, letterSpacing: "0.12em", textTransform: "uppercase", color }}>{text}</div>;
};

export const Counter: React.FC<{ from: number; to: number; x: number; y: number; w: number; size?: number; color?: string; frames?: number; delay?: number; display?: string; align?: "left" | "center" }> = ({ from, to, x, y, w, size = 220, color = C.text, frames = 36, delay = 0, display, align = "center" }) => {
  const f = useCurrentFrame();
  const v = Math.round(ease(f, delay, delay + frames, from, to));
  const done = f >= delay + frames;
  return <div style={{ position: "absolute", left: x, top: y, width: w, textAlign: align, font: `700 ${size}px/1 ${FONT_HEAD}`, color, fontVariantNumeric: "tabular-nums" }}>{done && display ? display : v}</div>;
};

/** Dashed or solid ring that draws itself and keeps rotating. */
export const Ring: React.FC<{ cx: number; cy: number; r: number; color?: string; sw?: number; dash?: string; draw?: number; rot?: number; progress?: number }> = ({ cx, cy, r, color = C.line, sw = 6, dash, draw = 14, rot = 0, progress = 1 }) => {
  const f = useCurrentFrame();
  const len = 2 * Math.PI * r;
  const p = ease(f, 0, draw) * progress;
  return (
    <svg style={{ position: "absolute", left: cx - r - sw, top: cy - r - sw, overflow: "visible" }} width={2 * r + 2 * sw} height={2 * r + 2 * sw}>
      <g transform={`rotate(${-90 + rot * f} ${r + sw} ${r + sw})`}>
        <circle cx={r + sw} cy={r + sw} r={r} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round"
          strokeDasharray={dash ?? `${len}`} strokeDashoffset={dash ? 0 : len * (1 - p)} opacity={dash ? p : 1} />
      </g>
    </svg>
  );
};

// ---- Line icons (14 px stroke at 560 px; here sized by `size`) ----
const SW = 14;
type IconProps = { size: number; color?: string };
const Svg: React.FC<{ size: number; children: React.ReactNode }> = ({ size, children }) => (
  <svg width={size} height={size} viewBox="0 0 280 280" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={SW}>{children}</svg>
);
export const CapIcon: React.FC<IconProps> = ({ size, color = C.amber }) => (
  <Svg size={size}><g stroke={color}><path d="M140 70 L250 120 L140 170 L30 120 Z" fill={`${color}1F`} /><path d="M70 150 V205 Q140 245 210 205 V150" /><path d="M250 120 V190" /></g></Svg>
);
export const MagnifierIcon: React.FC<IconProps> = ({ size, color = C.alarm }) => (
  <Svg size={size}><g stroke={color}><rect x="30" y="30" width="130" height="170" rx="22" fill={`${color}1F`} /><path d="M65 80 H125 M65 115 H125" /><circle cx="170" cy="170" r="52" fill={C.ink} /><path d="M208 208 L252 252" /></g></Svg>
);
export const WarnIcon: React.FC<IconProps> = ({ size, color = C.alarm }) => (
  <Svg size={size}><g stroke={color}><path d="M140 30 L250 230 H30 Z" fill={`${color}1F`} /><path d="M140 100 V160" /></g><circle cx="140" cy="195" r="7" fill={color} /></Svg>
);
export const ShieldIcon: React.FC<IconProps> = ({ size, color = C.signal }) => (
  <Svg size={size}><g stroke={color}><path d="M140 30 L240 70 V140 Q240 210 140 250 Q40 210 40 140 V70 Z" fill={`${color}1F`} /><path d="M95 140 L128 172 L190 105" /></g></Svg>
);

export const LowerThird: React.FC<{ sub?: string }> = ({ sub = "Study in Germany" }) => {
  const f = useCurrentFrame();
  const w = ease(f, 6, 16, 0, 560);
  const t = ease(f, 10, 18);
  const out = ease(f, 78, 86, 1, 0, EASE.in);
  return (
    <div style={{ position: "absolute", left: 80, bottom: 80, width: w, height: 100, background: C.panel, borderLeft: `6px solid ${C.amber}`, overflow: "hidden", opacity: out }}>
      <div style={{ position: "absolute", left: 30, top: 18, display: "flex", alignItems: "center", gap: 16, opacity: t }}>
        <div style={{ width: 20, height: 20, borderRadius: 10, background: C.amber }} />
        <div style={{ font: `700 44px ${FONT_HEAD}`, color: C.text }}>Vinoth</div>
      </div>
      <div style={{ position: "absolute", left: 66, top: 66, opacity: t, font: `500 28px ${FONT_BODY}`, color: C.mist }}>{sub}</div>
    </div>
  );
};
