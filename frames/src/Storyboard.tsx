import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { C } from "./theme";
import { Fonts, LowerThird, ease } from "./kit";
import { EASE } from "./theme";
import { pickLayout } from "./layouts";

export type SceneData = {
  id: number; start: number; end: number; act: string; narration: string; headline: string; layout: string;
  transition_to_next: { id: number; name: string };
  counters?: { from: number; to: number; unit?: string; display?: string }[];
  lower_third?: string;
  [k: string]: unknown;
};
const FR = 90, T0 = 80; // exit transition runs frames 80-90 (STYLE.md section 6)

/** Exit animation of the outgoing scene; the next scene's own entry completes the transition. */
const Exit: React.FC<{ id: number; last: boolean; children: React.ReactNode }> = ({ id, last, children }) => {
  const f = useCurrentFrame();
  const t = last ? 0 : ease(f, T0, FR - 1, 0, 1, EASE.inOut);
  let style: React.CSSProperties = {};
  let overlay: React.ReactNode = null;
  if (t > 0) {
    switch (id) {
      case 1: style = { transform: `translateX(${-1920 * t}px)` }; break;                       // slide push
      case 2: style = { opacity: 1 - Math.max(0, t - 0.5) * 2 };                                  // hazard wipe
        overlay = <div style={{ position: "absolute", top: -200, bottom: -200, width: 900, left: -1000 + 3200 * t, transform: "skewX(-20deg)", background: `repeating-linear-gradient(135deg,${C.alarm} 0 40px,${C.ink} 40px 80px)` }} />; break;
      case 3: style = { clipPath: `circle(${(1 - t) * 75}% at 50% 50%)` }; break;                // iris
      case 4: style = { opacity: f >= FR - 1 ? 0 : 1 };                                           // cut with flash
        overlay = <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: f >= FR - 3 ? 0.25 : 0 }} />; break;
      case 5: style = { transform: `scale(${1 + 0.6 * t})`, opacity: 1 - t }; break;             // zoom through
      case 6: overlay = (<>{[0, 1, 2, 3].map((i) => { const p = ease(f, T0 + i * 1.5, FR - 1, 0, 1); return <div key={i} style={{ position: "absolute", left: i * 480, width: 481, bottom: 0, height: 1080 * p, background: C.panel }} />; })}</>); break; // bar reveal
      case 7: style = { opacity: 1 - t }; break;                                                  // fade through ink
      case 8: style = { opacity: 1 - t, transform: `translateY(${-50 * t}px)` }; break;           // counter morph
    }
  }
  return (<AbsoluteFill style={{ background: C.ink }}><AbsoluteFill style={style}>{children}</AbsoluteFill>{overlay}</AbsoluteFill>);
};

export const Storyboard: React.FC<{ from: number; to: number; scenes: SceneData[] }> = ({ from, to, scenes }) => {
  const list = scenes.filter((s) => s.id >= from && s.id <= to).sort((a, b) => a.id - b.id);
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      <Fonts />
      {list.map((s, i) => {
        const L = pickLayout(s.layout);
        return (
          <Sequence key={s.id} from={i * FR} durationInFrames={FR} layout="none">
            <SceneWrap s={s} last={i === list.length - 1}><L s={s} /></SceneWrap>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
const SceneWrap: React.FC<{ s: SceneData; last: boolean; children: React.ReactNode }> = ({ s, last, children }) => (
  <Sequence from={0} durationInFrames={FR} layout="none">
    <AbsoluteFill>
      <Exit id={s.transition_to_next.id} last={last}>{children}{s.lower_third ? <LowerThird sub={s.lower_third.split("|")[1]?.replace(/\s*\(.*$/, "").trim()} /> : null}</Exit>
    </AbsoluteFill>
  </Sequence>
);
