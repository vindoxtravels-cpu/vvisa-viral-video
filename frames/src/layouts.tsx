import React from "react";
import { useCurrentFrame } from "remotion";
import { C, FONT_HEAD, FONT_BODY } from "./theme";
import { Background, CapIcon, Counter, Headline, Kicker, Label, MagnifierIcon, Ring, ShieldIcon, WarnIcon, ease, Fonts } from "./kit";
import { EASE } from "./theme";
import type { SceneData } from "./Storyboard";

type P = { s: SceneData };
export const ACCENT: Record<string, string> = { "1 Hook": C.alarm, "2 Prepare": C.signal };
const accentOf = (s: SceneData) => ACCENT[s.act] ?? C.amber;
const hlWords = (h: string) => { // last 1-2 words of the headline get the accent colour
  const w = h.replace(/[^A-Za-z0-9\- ]/g, "").split(" ");
  return w.slice(-Math.min(2, w.length));
};

/** Block 1: giant counter inside a drawing dashed ring, cap icon tilting in. */
const CentreHero: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters?.[0] ?? { from: 0, to: 18 };
  const tilt = ease(f, 6, 24, 30, 0, EASE.snap);
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="Student warning" />
    <Ring cx={960} cy={440} r={290} color={C.line} sw={6} draw={14} />
    <Ring cx={960} cy={440} r={230} color={C.alarm} sw={8} dash="4 22" rot={1.2} />
    <Counter from={c.from} to={c.to} x={660} y={330} w={600} size={260} frames={36} />
    <Label text="Months" x={660} y={600} w={600} align="center" delay={14} size={40} />
    <div style={{ position: "absolute", left: 1420, top: 330 + Math.sin(f / 9) * 6, transform: `rotate(${tilt}deg)`, opacity: ease(f, 6, 18) }}><CapIcon size={280} /></div>
    <Headline text={s.headline} size={84} x={80} y={830} w={1760} align="center" hl={["Then", "what"]} delay={8} />
  </>);
};

/** Block 2: cap -> timeline of 18 ticks -> magnifier. */
const Timeline: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const draw = ease(f, 4, 22, 0, 1);
  const x0 = 420, x1 = 1440, y = 560;
  const ticks = Array.from({ length: 18 }, (_, i) => i);
  return (<>
    <Background accent={C.alarm} glowX="70%" />
    <Kicker text="Student warning" />
    <Headline text={s.headline} size={110} x={80} y={200} w={1760} hl={["job-hunt"]} />
    <div style={{ position: "absolute", left: 90, top: 440, opacity: ease(f, 0, 14), transform: `translateY(${(1 - ease(f, 0, 14)) * 30}px)` }}><CapIcon size={230} /></div>
    <Label text="Graduate" x={80} y={690} w={250} align="center" color={C.text} delay={6} size={30} />
    <div style={{ position: "absolute", left: x0, top: y - 3, width: (x1 - x0) * draw, height: 6, background: C.line, borderRadius: 3 }} />
    {ticks.map((i) => {
      const p = ease(f, 10 + i * 3, 10 + i * 3 + 9, 0, 1, EASE.snap);
      const x = x0 + ((x1 - x0) * (i + 0.5)) / 18;
      return <div key={i} style={{ position: "absolute", left: x - 6, top: y - 28 * p, width: 12, height: 56 * p, borderRadius: 6, background: i === 17 ? C.alarm : C.amber }} />;
    })}
    <Label text="18 months" x={x0} y={640} w={x1 - x0} align="center" delay={30} size={34} />
    <div style={{ position: "absolute", left: 1560, top: 430 + Math.sin(f / 8) * 14, transform: `translateX(${Math.sin(f / 10) * 18}px)`, opacity: ease(f, 8, 20) }}><MagnifierIcon size={250} /></div>
  </>);
};

/** Block 3: headline left, Blue Card flips up on the right. */
const LeftTextCard: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const flip = ease(f, 4, 18, 70, 0);
  const o = ease(f, 4, 16);
  const sweep = ease(f, 30, 75, -200, 800, EASE.inOut);
  const dots = Array.from({ length: 12 }, (_, i) => i);
  return (<>
    <Background accent={C.amber} glowX="75%" />
    <Kicker text="Good news" color={C.signal} />
    <Headline text="Job found?" size={130} x={80} y={300} w={900} />
    <Headline text="Blue Card next." size={130} x={80} y={450} w={1000} hl={["Blue", "Card"]} hlColor={C.signal} delay={8} />
    <div style={{ position: "absolute", left: 1140, top: 340, width: 680, height: 420, perspective: 1200, opacity: o }}>
      <div style={{ width: 680, height: 420, borderRadius: 28, background: C.panel, border: `8px solid ${C.amber}`, transform: `rotateX(${flip}deg) translateY(${Math.sin(f / 12) * 6}px)`, overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: sweep, width: 90, background: "rgba(255,255,255,.12)", transform: "skewX(-20deg)" }} />
        <svg width="680" height="420" style={{ position: "absolute" }}>
          <g transform={`rotate(${f * 0.8} 340 190)`}>
            {dots.map((i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={340 + 90 * Math.cos(a)} cy={190 + 90 * Math.sin(a)} r={9} fill={C.amber} />; })}
          </g>
        </svg>
        <div style={{ position: "absolute", left: 40, bottom: 30, font: `700 42px ${FONT_HEAD}`, color: C.text, letterSpacing: "0.1em" }}>EU BLUE CARD</div>
      </div>
    </div>
  </>);
};


// ---------- Icons used by blocks 4-10 ----------
const SvgI: React.FC<{ size: number; children: React.ReactNode }> = ({ size, children }) => (
  <svg width={size} height={size} viewBox="0 0 280 280" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={14}>{children}</svg>
);
const PinIcon: React.FC<{ size: number; color?: string }> = ({ size, color = C.amber }) => (
  <SvgI size={size}><g stroke={color}><path d="M140 250 C70 170 50 130 50 100 A90 90 0 0 1 230 100 C230 130 210 170 140 250 Z" fill={`${color}1F`} /><circle cx="140" cy="100" r="32" /></g></SvgI>
);
const BagIcon: React.FC<{ size: number; color?: string }> = ({ size, color = C.amber }) => (
  <SvgI size={size}><g stroke={color}><rect x="40" y="90" width="200" height="150" rx="26" fill={`${color}1F`} /><path d="M95 90 V70 A45 45 0 0 1 185 70 V90" /><path d="M95 150 Q140 185 185 150" /></g></SvgI>
);
const PlaneIcon: React.FC<{ size: number; color?: string }> = ({ size, color = C.text }) => (
  <SvgI size={size}><g stroke={color}><path d="M30 150 L250 140 L30 130 Z" fill={`${color}1F`} /><path d="M120 142 L70 215 M120 138 L70 65 M60 142 L35 175 M60 138 L35 105" /></g></SvgI>
);
const LockIcon: React.FC<{ size: number; open: number; color?: string }> = ({ size, open, color = C.amber }) => (
  <SvgI size={size}><g stroke={color}>
    <g transform={`translate(${open * 18} ${-open * 34}) rotate(${open * 18} 190 110)`}><path d="M90 120 V90 A50 50 0 0 1 190 90 V120" /></g>
    <rect x="55" y="120" width="170" height="130" rx="24" fill={`${color}1F`} /><circle cx="140" cy="175" r="14" fill={color} /><path d="M140 190 V215" />
  </g></SvgI>
);

/** Block 4: three columns drop in, 4 frames apart. */
const ThreeColumns: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const cols = [80, 720, 1360];
  const card = (i: number) => {
    const t = ease(f, 6 + i * 4, 22 + i * 4);
    return { position: "absolute" as const, left: cols[i], top: 460 + (1 - t) * -80, width: 480, height: 400, borderRadius: 28, background: C.panel, border: `4px solid ${C.line}`, opacity: t };
  };
  const pulse = ease(f, 40, 46, 0, 1) - ease(f, 46, 56, 0, 1);
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="Student warning" />
    <Headline text={s.headline} size={110} x={80} y={200} w={1760} hl={["no", "safety", "net"]} />
    <div style={card(0)}>
      <div style={{ position: "absolute", left: 100, top: 40 + Math.sin(f / 10) * 8 }}><PinIcon size={280} /></div>
      <Label text="Country: Germany" x={0} y={335} w={480} align="center" size={28} delay={14} />
    </div>
    <div style={card(1)}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 60 + i * 130, top: 120 + Math.sin(f / 8 + i * 1.6) * 24, font: `700 150px ${FONT_HEAD}`, color: i === 1 ? C.alarm : C.amber }}>?</div>
      ))}
      <Label text="No plan" x={0} y={335} w={480} align="center" size={28} delay={18} />
    </div>
    <div style={card(2)}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", left: 60, top: 60 + i * 90, display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 54, height: 54, borderRadius: 12, border: `5px dashed ${pulse > 0.2 ? C.alarm : C.mist}`, transform: `scale(${1 + pulse * 0.12})` }} />
          <div style={{ width: 230 - i * 40, height: 14, borderRadius: 7, background: C.line }} />
        </div>
      ))}
      <Label text="Nothing ready" x={0} y={335} w={480} align="center" size={28} delay={22} />
    </div>
  </>);
};

/** Block 5: headline left, lock in a dashed ring on the right whose shackle opens and clicks shut. */
const LeftHeadlineLock: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const open = f < 30 ? ease(f, 14, 30, 0, 1) : f < 38 ? ease(f, 30, 38, 1, 0, EASE.in) : 0.12 + Math.max(0, Math.sin((f - 38) / 6)) * 0.35 * (f < 70 ? 1 : 0);
  const sc = ease(f, 4, 20, 0.8, 1);
  return (<>
    <Background accent={C.amber} glowX="78%" />
    <Kicker text="Student warning" />
    <Headline text="The secrets" size={130} x={80} y={300} w={1000} hl={["secrets"]} hlColor={C.amber} />
    <Headline text="nobody mentions." size={130} x={80} y={450} w={1100} delay={8} />
    <div style={{ position: "absolute", left: 1210, top: 260, width: 600, height: 600, transform: `scale(${sc})`, opacity: ease(f, 4, 14) }}>
      <Ring cx={300} cy={300} r={270} color={C.line} sw={6} draw={14} />
      <Ring cx={300} cy={300} r={225} color={C.amber} sw={6} dash="4 22" rot={0.9} />
      <div style={{ position: "absolute", left: 100, top: 100 }}><LockIcon size={400} open={open} /></div>
    </div>
  </>);
};

/** Block 6: range counter 3-4 over a row of four cap icons that light up in sequence. */
const NumberOverIconRow: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters?.[0] ?? { from: 0, to: 4, display: "3-4" };
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="Student warning" />
    <Counter from={c.from} to={c.to} display={c.display} x={460} y={190} w={1000} size={280} color={C.alarm} frames={12} />
    <Label text="students every day" x={160} y={500} w={1600} align="center" size={52} color={C.text} delay={10} />
    {[0, 1, 2, 3].map((i) => {
      const t = ease(f, 14 + i * 4, 28 + i * 4, 0, 1, EASE.snap);
      const lit = f >= 30 + i * 6;
      const pulse = lit ? 1 + Math.sin((f - 30 - i * 6) / 6) * 0.04 : 1;
      return <div key={i} style={{ position: "absolute", left: 320 + i * 320, top: 640 + (1 - t) * 60, opacity: t, transform: `scale(${t * pulse})` }}><CapIcon size={240} color={lit ? C.amber : C.mist} /></div>;
    })}
  </>);
};

/** Block 7: 6x3 calendar grid fills; last cell turns Alarm with an X and shakes. */
const GridLeft: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const shake = f >= 62 && f < 68 ? (f % 2 ? 8 : -8) : 0;
  return (<>
    <Background accent={C.alarm} glowX="30%" />
    <Kicker text="Student warning" />
    <div style={{ position: "absolute", left: 80, top: 300, transform: `translateX(${shake}px)` }}>
      {Array.from({ length: 18 }, (_, i) => {
        const col = i % 6, row = Math.floor(i / 6);
        const t = ease(f, 4 + i * 3, 4 + i * 3 + 8, 0, 1);
        const last = i === 17 && f >= 60;
        return (
          <div key={i} style={{ position: "absolute", left: col * 140, top: row * 140, width: 120, height: 120, borderRadius: 20, background: last ? `${C.alarm}33` : t > 0.5 ? `${C.amber}${Math.round(40 + 130 * t).toString(16)}` : C.panel, border: `4px solid ${last ? C.alarm : C.line}`, transform: `scale(${0.8 + 0.2 * t})` }}>
            {last && <svg width="112" height="112" viewBox="0 0 112 112" stroke={C.alarm} strokeWidth="12" strokeLinecap="round"><path d="M30 30 L82 82 M82 30 L30 82" /></svg>}
          </div>
        );
      })}
    </div>
    <Headline text="No offer" size={104} x={1020} y={330} w={840} hl={["No", "offer"]} />
    <Headline text="in 18 months?" size={104} x={1020} y={450} w={840} delay={6} />
    <Label text="18 months" x={1020} y={640} size={40} delay={20} />
  </>);
};

/** Block 8: dashed diagonal route; delivery bag loops along it. */
const DiagonalRoute: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const a = { x: 260, y: 840 }, b = { x: 1600, y: 420 };
  const draw = ease(f, 4, 22);
  const t = ((f - 12) % 60 + 60) % 60 / 60;
  const te = ease(t * 60, 0, 60, 0, 1, EASE.inOut);
  const bx = a.x + (b.x - a.x) * te, by = a.y + (b.y - a.y) * te - Math.sin(te * Math.PI) * 30;
  return (<>
    <Background accent={C.amber} glowX="60%" />
    <Kicker text="Student warning" />
    <Headline text="Uber Eats instead." size={120} x={80} y={200} w={1300} hl={["Uber", "Eats"]} hlColor={C.amber} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080">
      <line x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * draw} y2={a.y + (b.y - a.y) * draw} stroke={C.line} strokeWidth="10" strokeDasharray="6 26" strokeLinecap="round" />
      <circle cx={a.x} cy={a.y} r="18" fill={C.mist} />
    </svg>
    <Label text="Job hunt" x={a.x - 120} y={a.y + 40} w={240} align="center" size={30} delay={10} />
    <div style={{ position: "absolute", left: b.x - 100, top: b.y - 290, opacity: ease(f, 14, 26) }}><PinIcon size={200} color={C.signal} /></div>
    <div style={{ position: "absolute", left: bx - 90, top: by - 150, opacity: ease(f, 10, 20) }}><BagIcon size={180} /></div>
    <Label text="18 months" x={1500} y={880} size={34} delay={30} color={C.alarm} />
  </>);
};

/** Block 9: flat income chart rising then hitting a ceiling. */
const LineChart: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const draw = ease(f, 8, 50, 0, 1);
  const ceil = 470 + ease(f, 40, 85, 0, 20);
  const pts = "160,860 480,800 800,640 1100,520 1400,486 1760,480";
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="Student warning" />
    <Headline text="Stuck. Never growing." size={110} x={80} y={190} w={1760} hl={["Never", "growing"]} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080">
      <line x1="160" y1="380" x2="160" y2="860" stroke={C.line} strokeWidth="6" strokeLinecap="round" opacity={ease(f, 0, 10)} />
      <line x1="160" y1="860" x2="1760" y2="860" stroke={C.line} strokeWidth="6" strokeLinecap="round" opacity={ease(f, 0, 10)} />
      <line x1="160" y1={ceil} x2="1760" y2={ceil} stroke={C.alarm} strokeWidth="5" strokeDasharray="18 14" opacity={ease(f, 30, 44)} />
      <polyline points={pts} fill="none" stroke={C.amber} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
      <circle cx={160 + 1600 * Math.min(draw, 1) * 1} cy={draw < 1 ? 860 - 380 * draw : 480} r={14 + Math.sin(f / 4) * 3} fill={C.amber} opacity={draw > 0.02 ? 1 : 0} />
    </svg>
    <Label text="Income" x={80} y={330} size={30} delay={4} />
    <Label text="Time in Germany" x={1360} y={885} size={30} delay={6} />
    <Label text="No growth" x={1480} y={ceil - 50} size={34} color={C.alarm} delay={36} />
  </>);
};

/** Block 10: arc from HOME to GERMANY; the plane flies, the arc breaks into dashes and dissolves. */
const ArcCentre: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const P0 = { x: 260, y: 700 }, P1 = { x: 960, y: 140 }, P2 = { x: 1660, y: 700 };
  const prog = ease(f, 4, 40, 0, 0.82);
  const at = (t: number) => ({ x: (1 - t) ** 2 * P0.x + 2 * (1 - t) * t * P1.x + t * t * P2.x, y: (1 - t) ** 2 * P0.y + 2 * (1 - t) * t * P1.y + t * t * P2.y });
  const tip = at(prog), nx = at(Math.min(1, prog + 0.01));
  const ang = (Math.atan2(nx.y - tip.y, nx.x - tip.x) * 180) / Math.PI;
  const dissolve = ease(f, 48, 82, 1, 0, EASE.inOut);
  const brk = ease(f, 40, 56, 0, 1);
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="Student warning" />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080">
      <path d="M260 700 Q960 140 1660 700" fill="none" stroke={C.amber} strokeWidth="8" strokeLinecap="round" pathLength={1} strokeDasharray={`${prog * (1 - brk * 0.6)} ${0.02 + brk * 0.02}`} strokeDashoffset={0} opacity={dissolve} />
      <path d="M260 700 Q960 140 1660 700" fill="none" stroke={C.line} strokeWidth="4" strokeDasharray="6 22" opacity={ease(f, 0, 12) * 0.8} />
      <circle cx={P0.x} cy={P0.y} r="20" fill={C.mist} />
      <circle cx={P2.x} cy={P2.y} r="20" fill={C.signal} opacity={f > 50 ? 0.25 + 0.2 * Math.sin(f) : 0.5} />
    </svg>
    <Label text="Home" x={P0.x - 120} y={P0.y + 40} w={240} align="center" size={30} />
    <Label text="Germany" x={P2.x - 150} y={P2.y + 40} w={300} align="center" size={30} color={C.signal} delay={6} />
    <div style={{ position: "absolute", left: tip.x - 70, top: tip.y - 70, transform: `rotate(${ang}deg)`, opacity: dissolve }}><PlaneIcon size={140} /></div>
    <Headline text="Not why you came." size={100} x={80} y={830} w={1760} align="center" hl={["why", "you", "came"]} delay={10} />
  </>);
};


// ---------- Blocks 11-19 ----------
const CheckMark: React.FC<{ size: number; p: number; color?: string }> = ({ size, p, color = C.signal }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"><path d="M18 52 L40 74 L82 26" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /></svg>
);
const CrossMark: React.FC<{ size: number; p: number; color?: string }> = ({ size, p, color = C.alarm }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"><path d="M22 22 L78 78" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, p * 2)} /><path d="M78 22 L22 78" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, p * 2 - 1)} /></svg>
);

/** Block 11: range counter 2-3 on the left, three task rows slide in from the right. */
const LeftNumberRightStack: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters?.[0] ?? { from: 0, to: 3, display: "2-3" };
  const rows = [{ t: "Learn German", on: true }, { t: "", on: false }, { t: "", on: false }];
  return (<>
    <Background accent={C.signal} glowX="70%" />
    <Kicker text="Prepare" color={C.amber} />
    <Counter from={c.from} to={c.to} display={c.display} x={80} y={300} w={760} size={280} color={C.signal} frames={12} align="left" />
    <Label text="things to do first" x={90} y={620} size={44} color={C.text} delay={10} />
    {rows.map((r, i) => {
      const t = ease(f, 8 + i * 4, 24 + i * 4);
      const hl = r.on && f > 26;
      return (
        <div key={i} style={{ position: "absolute", left: 1000 + (1 - t) * 700, top: 280 + i * 190, width: 800, height: 150, borderRadius: 28, background: C.panel, border: `${hl ? 6 : 4}px solid ${hl ? C.signal : C.line}`, transform: `scale(${1 + (r.on ? Math.sin(f / 10) * 0.015 : 0)})`, opacity: t }}>
          <div style={{ position: "absolute", left: 36, top: 44, width: 62, height: 62, borderRadius: 31, border: `6px solid ${r.on ? C.signal : C.line}` }}>{r.on && <CheckMark size={50} p={ease(f, 30, 42)} />}</div>
          {r.on ? <div style={{ position: "absolute", left: 130, top: 40, font: `700 56px ${FONT_HEAD}`, color: C.text }}>{r.t}</div>
            : <div style={{ position: "absolute", left: 130, top: 62, width: 480 - i * 110, height: 22, borderRadius: 11, background: C.line }} />}
        </div>
      );
    })}
  </>);
};

/** Block 12: big ring fills as the day counter runs to 220. */
const RingCentre: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters?.[0] ?? { from: 0, to: 220, display: "200-220" };
  const p = ease(f, 6, 60, 0, 1);
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="Prepare" color={C.amber} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080">
      {Array.from({ length: 44 }, (_, i) => { const a = (i / 44) * Math.PI * 2 - Math.PI / 2; const on = i / 44 <= p; return <line key={i} x1={960 + 340 * Math.cos(a)} y1={470 + 340 * Math.sin(a)} x2={960 + 372 * Math.cos(a)} y2={470 + 372 * Math.sin(a)} stroke={on ? C.signal : C.line} strokeWidth="6" strokeLinecap="round" />; })}
    </svg>
    <Ring cx={960} cy={470} r={290} color={C.line} sw={22} draw={6} />
    <Ring cx={960} cy={470} r={290} color={C.signal} sw={22} draw={1} progress={p} />
    <Counter from={c.from} to={c.to} display={c.display} x={560} y={395} w={800} size={118} frames={54} delay={6} color={C.text} />
    <Label text="days" x={560} y={540} w={800} align="center" size={40} delay={10} />
    <div style={{ position: "absolute", left: 1450, top: 330 + Math.sin(f / 9) * 10, opacity: ease(f, 10, 22) }}>
      <svg width="260" height="260" viewBox="0 0 280 280" fill="none" stroke={C.amber} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><path d="M40 60 Q90 40 140 70 Q190 40 240 60 V220 Q190 200 140 230 Q90 200 40 220 Z" fill={`${C.amber}1F`} /><path d="M140 70 V230" /></svg>
    </div>
    <Headline text="That's enough." size={84} x={80} y={850} w={1760} align="center" hl={["enough"]} hlColor={C.signal} delay={30} />
  </>);
};

/** Block 13: top half German ticked, bottom half plane descending, NOT LATER stamp. */
const SplitTopBottom: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const d = ease(f, 6, 70, 0, 1, EASE.inOut);
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="Prepare" color={C.amber} />
    <Headline text="Before you land." size={100} x={80} y={190} w={900} />
    <div style={{ position: "absolute", left: 1040, top: 190, width: 780, height: 130, borderRadius: 26, background: C.panel, border: `4px solid ${C.signal}`, opacity: ease(f, 4, 16) }}>
      <div style={{ position: "absolute", left: 32, top: 28 }}><CheckMark size={74} p={ease(f, 8, 20)} /></div>
      <div style={{ position: "absolute", left: 140, top: 30, font: `700 60px ${FONT_HEAD}`, color: C.text }}>German</div>
    </div>
    <div style={{ position: "absolute", left: 80, right: 80, top: 450, height: 3, background: C.line }} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080">
      <line x1="200" y1="900" x2="1720" y2="900" stroke={C.line} strokeWidth="8" strokeLinecap="round" />
      <line x1="300" y1="900" x2="1620" y2="900" stroke={C.mist} strokeWidth="6" strokeDasharray="40 36" />
    </svg>
    <div style={{ position: "absolute", left: 200 + d * 760, top: 520 + d * 280, transform: `rotate(${8 + d * 6}deg)` }}><PlaneIcon size={200} /></div>
    <div style={{ position: "absolute", right: 120, top: 600, opacity: ease(f, 40, 48), transform: `scale(${ease(f, 40, 50, 1.5, 1, EASE.snap)}) rotate(-6deg)`, border: `8px solid ${C.alarm}`, borderRadius: 18, padding: "10px 36px", font: `700 84px ${FONT_HEAD}`, color: C.alarm }}>NOT LATER</div>
  </>);
};

/** Block 14: clock with a sweeping second hand and a 3-2-1 countdown. */
const CentreTimer: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const sc = ease(f, 0, 14, 0.7, 1, EASE.snap);
  const ang = (f / 90) * 360 * 2;
  const digit = 3 - Math.floor(((f / 30) % 3));
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="Prepare" color={C.amber} />
    <div style={{ position: "absolute", left: 660, top: 130, width: 600, height: 600, transform: `scale(${sc})` }}>
      <Ring cx={300} cy={300} r={270} color={C.text} sw={14} draw={10} />
      {Array.from({ length: 12 }, (_, i) => <div key={i} style={{ position: "absolute", left: 296, top: 40, width: 8, height: 34, background: C.mist, borderRadius: 4, transformOrigin: "4px 260px", transform: `rotate(${i * 30}deg)` }} />)}
      <div style={{ position: "absolute", left: 295, top: 70, width: 10, height: 230, background: C.alarm, borderRadius: 5, transformOrigin: "5px 230px", transform: `rotate(${ang}deg)` }} />
      <div style={{ position: "absolute", left: 280, top: 280, width: 40, height: 40, borderRadius: 20, background: C.amber }} />
      <div style={{ position: "absolute", left: 0, top: 380, width: 600, textAlign: "center", font: `700 84px ${FONT_HEAD}`, color: C.text }}>00:0{digit}</div>
    </div>
    <div style={{ position: "absolute", left: 1400, top: 330, width: 440, padding: 28, borderRadius: 24, background: C.panel, border: `4px solid ${C.line}`, opacity: ease(f, 14, 28), transform: `translateX(${(1 - ease(f, 14, 28)) * 120}px)` }}>
      <div style={{ font: `600 30px ${FONT_BODY}`, color: C.mist, letterSpacing: "0.08em" }}>ENGLISH</div>
      <div style={{ font: `700 64px ${FONT_HEAD}`, color: C.signal }}>= admission</div>
    </div>
    <Headline text="Do it today." size={96} x={80} y={800} w={1760} align="center" hl={["today"]} hlColor={C.amber} delay={10} />
  </>);
};

/** Block 15: two cards flip in: admission ticked, job crossed. */
const TwoCards: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const flip = (d: number) => ease(f, d, d + 14, 90, 0);
  const shake = f >= 44 && f < 50 ? (f % 2 ? 8 : -8) : 0;
  const card = (x: number, c: string, d: number) => ({ position: "absolute" as const, left: x, top: 380, width: 780, height: 440, borderRadius: 32, background: C.panel, border: `6px solid ${c}`, transform: `perspective(1400px) rotateY(${flip(d)}deg) translateX(${x > 900 ? shake : 0}px)`, opacity: ease(f, d, d + 8) });
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="Prepare" color={C.amber} />
    <Headline text="Admission yes. Job no." size={110} x={80} y={190} w={1760} hl={["Job", "no"]} />
    <div style={card(140, C.signal, 6)}>
      <div style={{ position: "absolute", left: 60, top: 70, font: `700 84px ${FONT_HEAD}`, color: C.text }}>Admission</div>
      <div style={{ position: "absolute", left: 60, top: 190, font: `500 40px ${FONT_BODY}`, color: C.mist }}>English is enough</div>
      <div style={{ position: "absolute", right: 70, bottom: 50 }}><CheckMark size={150} p={ease(f, 22, 36)} /></div>
    </div>
    <div style={card(1000, C.alarm, 12)}>
      <div style={{ position: "absolute", left: 60, top: 70, font: `700 84px ${FONT_HEAD}`, color: C.text }}>Job</div>
      <div style={{ position: "absolute", left: 60, top: 190, font: `500 40px ${FONT_BODY}`, color: C.mist }}>Needs German</div>
      <div style={{ position: "absolute", right: 70, bottom: 50 }}><CrossMark size={150} p={ease(f, 36, 52)} /></div>
    </div>
  </>);
};

/** Block 16: delivery bag trapped inside a spinning loop arrow. */
const LoopCentre: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const col = f < 40 ? C.alarm : C.amber;
  const rot = f * 6;
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="Prepare" color={C.amber} />
    <Headline text="Stop delivering. Start preparing." size={92} x={80} y={190} w={1760} align="center" hl={["Start", "preparing"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 710, top: 340, width: 500, height: 500, opacity: ease(f, 0, 12) }}>
      <svg width="500" height="500" viewBox="0 0 500 500" style={{ transform: `rotate(${rot}deg)` }} fill="none" stroke={col} strokeWidth="16" strokeLinecap="round">
        <circle cx="250" cy="250" r="220" strokeDasharray="1000 382" />
        <path d="M250 18 L300 -18 M250 18 L296 58" transform="translate(0 0)" />
      </svg>
      <div style={{ position: "absolute", left: 100, top: 100 + Math.sin(f / 9) * 8 }}><BagIcon size={300} color={col} /></div>
    </div>
    <Label text="Struggling" x={560} y={870} w={800} align="center" size={36} delay={14} />
  </>);
};

/** Block 17: giant quote, LATER struck through; calendar pages flip on the right. */
const QuoteLeft: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const strike = ease(f, 46, 60);
  const pages = [0, 1, 2, 3];
  return (<>
    <Background accent={C.amber} glowX="75%" />
    <Kicker text="Prepare" color={C.amber} />
    <div style={{ position: "absolute", left: 70, top: 160, font: `700 340px/1 ${FONT_HEAD}`, color: C.amber, opacity: ease(f, 0, 12) }}>“</div>
    <Headline text="I'll learn it" size={130} x={80} y={440} w={1000} />
    <div style={{ position: "absolute", left: 80, top: 590, font: `700 130px/1.05 ${FONT_HEAD}`, color: C.alarm, opacity: ease(f, 12, 26) }}>
      later.”
      <div style={{ position: "absolute", left: -10, top: 66, height: 12, width: 480 * strike, background: C.text, borderRadius: 6 }} />
    </div>
    <div style={{ position: "absolute", left: 1250, top: 300, width: 520, height: 520, perspective: 1400 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 28, background: C.panel, border: `6px solid ${C.line}` }} />
      {pages.map((i) => {
        const t = (((f - i * 12) % 48) + 48) % 48 / 48;
        const rotX = -t * 150;
        return <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 520, height: 260, transformOrigin: "50% 100%", transform: `rotateX(${rotX}deg)`, background: C.panel, border: `6px solid ${C.amber}`, borderRadius: "28px 28px 0 0", opacity: 1 - Math.max(0, t - 0.7) * 3, font: `700 120px ${FONT_HEAD}`, color: C.text, textAlign: "center", lineHeight: "250px", backfaceVisibility: "hidden" }}>{String(i * 7 + 1 + Math.floor(f / 12)).padStart(2, "0")}</div>;
      })}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 60, textAlign: "center", font: `600 40px ${FONT_HEAD}`, letterSpacing: "0.2em", color: C.mist }}>LATER</div>
    </div>
  </>);
};

/** Block 18: three speech bubbles cascade; the last one reads NO JOB. */
const BubbleCascade: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const shake = f >= 40 && f < 46 ? (f % 2 ? 8 : -8) : 0;
  return (<>
    <Background accent={C.alarm} glowX="70%" />
    <Kicker text="Prepare" color={C.amber} />
    <Headline text="I've heard" size={120} x={80} y={330} w={900} />
    <Headline text="this a lot." size={120} x={80} y={460} w={900} hl={["a", "lot"]} hlColor={C.amber} delay={6} />
    {[0, 1, 2].map((i) => {
      const t = ease(f, 6 + i * 6, 22 + i * 6, 0, 1, EASE.snap);
      const last = i === 2;
      return (
        <div key={i} style={{ position: "absolute", left: 1000 + i * 50, top: 180 + i * 250 + (1 - t) * -120, width: 700, height: 190, borderRadius: 40, background: last ? `${C.alarm}22` : C.panel, border: `6px solid ${last ? C.alarm : C.line}`, opacity: t, transform: `translateX(${last ? shake : 0}px)` }}>
          <div style={{ position: "absolute", left: 50, top: 60, display: "flex", gap: 18, alignItems: "center" }}>
            {last ? <div style={{ font: `700 80px ${FONT_HEAD}`, color: C.alarm }}>NO JOB</div> : [0, 1, 2].map((d) => <div key={d} style={{ width: 28, height: 28, borderRadius: 14, background: C.mist, transform: `translateY(${Math.sin(f / 6 + d) * 8}px)` }} />)}
          </div>
          <div style={{ position: "absolute", left: 60, bottom: -34, width: 0, height: 0, borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderTop: `34px solid ${last ? C.alarm : C.line}` }} />
        </div>
      );
    })}
  </>);
};

/** Block 19: headline left; country outline with expanding pulse rings and a rotating dial. */
const HeadlineMap: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const pts = "1480,240 1600,260 1700,330 1690,430 1740,520 1690,640 1600,730 1560,830 1440,860 1360,800 1380,700 1320,610 1340,500 1300,400 1380,300";
  const sc = ease(f, 0, 14, 0.9, 1, EASE.snap);
  return (<>
    <Background accent={C.alarm} glowX="78%" />
    <Kicker text="Prepare" color={C.amber} />
    <Headline text="Germany has" size={140} x={80} y={330} w={1000} />
    <Headline text="changed." size={140} x={80} y={490} w={1000} hl={["changed"]} delay={6} />
    <svg style={{ position: "absolute", left: 0, top: 0, transform: `scale(${sc})`, transformOrigin: "1520px 550px" }} width="1920" height="1080">
      {[0, 1, 2].map((i) => { const t = ((f + i * 30) % 90) / 90; return <circle key={i} cx="1520" cy="550" r={60 + t * 340} fill="none" stroke={C.alarm} strokeWidth="6" opacity={(1 - t) * 0.7} />; })}
      <polygon points={pts} fill={`${C.alarm}1F`} stroke={C.alarm} strokeWidth="10" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(f, 0, 24)} />
      <g transform={`rotate(${f * 2} 1520 550)`}><circle cx="1520" cy="550" r="120" fill="none" stroke={C.amber} strokeWidth="8" strokeDasharray="4 22" /><line x1="1520" y1="550" x2="1520" y2="450" stroke={C.amber} strokeWidth="10" strokeLinecap="round" /></g>
      <circle cx="1520" cy="550" r="14" fill={C.amber} />
    </svg>
  </>);
};


// ---------- Blocks 20-30 (act 3: the shift) ----------
const Sheet: React.FC<{ x: number; y: number; w: number; h: number; color?: string; rows?: number; tick?: number; rot?: number; op?: number }> = ({ x, y, w, h, color = C.line, rows = 6, tick = -1, rot = 0, op = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 24, background: C.panel, border: `5px solid ${color}`, transform: `rotate(${rot}deg)`, opacity: op, overflow: "hidden" }}>
    {Array.from({ length: rows }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: 28, top: 36 + i * ((h - 70) / rows), display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 26, height: 26, borderRadius: 7, border: `4px solid ${i <= tick ? C.signal : C.mist}`, background: i <= tick ? `${C.signal}55` : "transparent" }} />
        <div style={{ width: w - 130 - (i % 3) * 40, height: 12, borderRadius: 6, background: C.line }} />
      </div>
    ))}
  </div>
);

/** Block 20: old 2022 card (struck through) -> NOW card. */
const TwoYearCards: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters?.[0] ?? { from: 2018, to: 2022, display: "2022" };
  const sl = (d: number, dir: number) => (1 - ease(f, d, d + 16)) * 700 * dir;
  const strike = ease(f, 30, 44);
  const pulse = 0.5 + 0.5 * Math.sin(f / 5);
  return (<>
    <Background accent={C.alarm} glowX="72%" />
    <Kicker text="The shift" />
    <Headline text="Not like 2022 anymore." size={104} x={80} y={170} w={1760} hl={["2022"]} />
    <div style={{ position: "absolute", left: 120 + sl(4, -1), top: 380, width: 700, height: 440, borderRadius: 32, background: C.panel, border: `6px solid ${C.line}`, opacity: 0.9 }}>
      <Counter from={c.from} to={c.to} display={c.display} x={0} y={110} w={700} size={210} color={C.mist} frames={26} delay={6} />
      <div style={{ position: "absolute", left: 60, top: 220, width: 580 * strike, height: 14, background: C.alarm, borderRadius: 7, transform: "rotate(-14deg)", transformOrigin: "left" }} />
    </div>
    <svg style={{ position: "absolute", left: 830, top: 540 }} width="260" height="100" fill="none" stroke={C.mist} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, 16, 28)}><path d="M20 50 H220 M180 14 L226 50 L180 86" /></svg>
    <div style={{ position: "absolute", left: 1100 + sl(8, 1), top: 380, width: 700, height: 440, borderRadius: 32, background: C.panel, border: `${6 + pulse * 4}px solid ${C.alarm}` }}>
      <div style={{ position: "absolute", left: 0, top: 120, width: 700, textAlign: "center", font: `700 190px ${FONT_HEAD}`, color: C.text }}>NOW</div>
    </div>
  </>);
};

/** Block 21: rising bars + exam sheet drops in. */
const BarsSheet: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const hs = [140, 220, 320, 430, 540, 640];
  const drop = ease(f, 30, 46, -300, 0, EASE.snap);
  return (<>
    <Background accent={C.alarm} glowX="30%" />
    <Kicker text="The shift" />
    <Headline text="Competition up. New test." size={104} x={80} y={160} w={1760} hl={["up", "New", "test"]} />
    {hs.map((h, i) => {
      const t = ease(f, 4 + i * 3, 22 + i * 3);
      const wob = Math.sin(f / 7 + i) * 6 * (f > 30 ? 1 : 0);
      return <div key={i} style={{ position: "absolute", left: 140 + i * 170, bottom: 120, width: 130, height: h * t + wob, borderRadius: "16px 16px 0 0", background: i >= 4 ? C.alarm : C.amber }} />;
    })}
    <svg style={{ position: "absolute", left: 480, top: 330 }} width="400" height="160" fill="none" stroke={C.alarm} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, 24, 36)}><path d="M20 140 L360 30 M270 24 L362 30 L330 118" /></svg>
    <Sheet x={1270} y={330 + drop} w={470} h={590} color={C.amber} rows={7} rot={-3} />
    <div style={{ position: "absolute", left: 1620, top: 300 + drop, opacity: f % 14 < 9 ? 1 : 0.45, background: C.amber, color: C.ink, font: `700 40px ${FONT_HEAD}`, borderRadius: 14, padding: "8px 22px", transform: "rotate(6deg)" }}>NEW</div>
  </>);
};

/** Block 22: exam sheet centre, atom left, flask right. */
const ExamSheetCentre: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const sc = ease(f, 0, 16, 0.8, 1, EASE.snap);
  const tick = Math.floor(Math.max(0, f - 14) / 8) - 1;
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The shift" />
    <Headline text="A test: chemistry, physics." size={84} x={80} y={150} w={1760} align="center" hl={["chemistry", "physics"]} hlColor={C.amber} />
    <div style={{ transform: `scale(${sc})`, transformOrigin: "960px 600px" }}><Sheet x={690} y={300} w={540} h={640} color={C.line} rows={6} tick={tick} /></div>
    <svg style={{ position: "absolute", left: 150, top: 400 }} width="400" height="400" viewBox="-200 -200 400 400" fill="none" stroke={C.signal} strokeWidth="9" opacity={ease(f, 4, 18)}>
      {[0, 60, 120].map((a) => <ellipse key={a} rx="170" ry="60" transform={`rotate(${a})`} />)}
      <circle r="22" fill={C.signal} />
      {[0, 60, 120].map((a, i) => { const t = f / 14 + i * 2; return <circle key={a} cx={170 * Math.cos(t)} cy={60 * Math.sin(t)} r="14" fill={C.text} stroke="none" transform={`rotate(${a})`} />; })}
    </svg>
    <svg style={{ position: "absolute", left: 1370, top: 400 }} width="400" height="400" viewBox="0 0 280 280" fill="none" stroke={C.amber} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, 6, 20)}>
      <path d="M110 30 H170 M125 30 V110 L50 230 Q40 250 65 250 H215 Q240 250 230 230 L155 110 V30" fill={`${C.amber}1F`} />
      {[0, 1, 2, 3].map((i) => { const t = ((f / 40 + i / 4) % 1); return <circle key={i} cx={120 + i * 14} cy={220 - t * 90} r={7 - t * 3} fill={C.amber} stroke="none" opacity={1 - t} />; })}
    </svg>
  </>);
};

/** Block 23: two circles apart, not-equal sign between. */
const TwoCirclesApart: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const g = ease(f, 0, 16, 0.2, 1);
  const drift = Math.sin(f / 14) * 10;
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="The shift" />
    <Headline text="Your field? Completely different." size={90} x={80} y={150} w={1760} align="center" hl={["different"]} />
    {[{ cx: 500, c: C.amber, t: "Chemistry + physics", k: -1 }, { cx: 1420, c: C.signal, t: "Your domain", k: 1 }].map((o, i) => (
      <div key={i} style={{ position: "absolute", left: o.cx - 260 + o.k * drift, top: 320, width: 520, height: 520, transform: `scale(${g})` }}>
        <Ring cx={260} cy={260} r={250} color={o.c} sw={8} draw={14} />
        <Ring cx={260} cy={260} r={205} color={o.c} sw={5} dash="4 22" rot={i ? -1 : 1} />
        <div style={{ position: "absolute", left: 40, top: 190, width: 440, textAlign: "center", font: `700 54px/1.1 ${FONT_HEAD}`, color: C.text }}>{o.t}</div>
      </div>
    ))}
    <div style={{ position: "absolute", left: 860, top: 470, width: 200, textAlign: "center", font: `700 230px ${FONT_HEAD}`, color: C.alarm, opacity: ease(f, 14, 24), transform: `scale(${ease(f, 14, 26, 1.8, 1, EASE.snap)})` }}>≠</div>
  </>);
};

/** Block 24: sheet -> arrow -> code window. */
const WindowCardArrow: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const lines = [380, 520, 300, 460, 220];
  const bad = f > 40;
  return (<>
    <Background accent={C.alarm} glowX="70%" />
    <Kicker text="The shift" />
    <Headline text="IT? Same test." size={110} x={80} y={150} w={1760} hl={["Same", "test"]} />
    <Sheet x={110 + (1 - ease(f, 0, 14)) * -300} y={420} w={300} h={400} color={C.amber} rows={5} rot={-3} />
    <svg style={{ position: "absolute", left: 420, top: 440 }} width="650" height="320" fill="none" stroke={C.alarm} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 200 Q300 -40 580 160" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(f, 8, 24)} />
      <path d="M520 110 L590 164 L510 200" opacity={ease(f, 22, 30)} />
    </svg>
    <div style={{ position: "absolute", left: 1090 + (1 - ease(f, 16, 30, 0, 1, EASE.snap)) * 300, top: 330, width: 730, height: 520, borderRadius: 28, background: C.panel, border: `6px solid ${C.line}`, opacity: ease(f, 16, 26) }}>
      <div style={{ position: "absolute", left: 30, top: 28, display: "flex", gap: 14 }}>{[C.alarm, C.amber, C.signal].map((c) => <div key={c} style={{ width: 22, height: 22, borderRadius: 11, background: c }} />)}</div>
      {lines.map((w, i) => <div key={i} style={{ position: "absolute", left: 40 + (i % 2) * 50, top: 100 + i * 68, height: 20, borderRadius: 10, background: i % 2 ? C.signal : C.amber, width: w * ease(f, 28 + i * 6, 40 + i * 6) }} />)}
      <div style={{ position: "absolute", right: 28, bottom: 24, width: 88, height: 88, borderRadius: 44, background: bad ? C.alarm : C.amber, color: C.ink, textAlign: "center", font: `700 64px/88px ${FONT_HEAD}`, transform: `scale(${1 + Math.sin(f / 4) * 0.05})` }}>{bad ? "!" : "?"}</div>
    </div>
  </>);
};

/** Block 25: headline left, target right with an arrow landing in the bullseye. */
const HeadlineTarget: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const fly = ease(f, 6, 30, 0, 1, EASE.in);
  const cx = 1440, cy = 560;
  const ax = cx - 900 * (1 - fly), ay = cy - 500 * (1 - fly);
  const shock = ease(f, 30, 60, 0, 1);
  return (<>
    <Background accent={C.amber} glowX="75%" />
    <Kicker text="The shift" />
    <Headline text="Master it." size={140} x={80} y={330} w={1000} />
    <Headline text="Expect results." size={140} x={80} y={490} w={1000} hl={["results"]} hlColor={C.amber} delay={8} />
    {[320, 240, 160, 80].map((r, i) => <Ring key={r} cx={cx} cy={cy} r={r} color={i % 2 ? C.alarm : C.mist} sw={14} draw={10 + i * 3} />)}
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080">
      <circle cx={cx} cy={cy} r={20} fill={C.alarm} />
      <circle cx={cx} cy={cy} r={40 + shock * 300} fill="none" stroke={C.amber} strokeWidth="8" opacity={(1 - shock) * (f > 30 ? 1 : 0)} />
      <g transform={`translate(${ax} ${ay}) rotate(29)`}><line x1="-170" y1="0" x2="0" y2="0" stroke={C.text} strokeWidth="10" strokeLinecap="round" /><path d="M0 0 L-24 -14 M0 0 L-24 14" stroke={C.text} strokeWidth="10" strokeLinecap="round" /><path d="M-170 0 L-195 -16 M-170 0 L-195 16" stroke={C.amber} strokeWidth="10" strokeLinecap="round" /></g>
    </svg>
  </>);
};

/** Block 26: difficulty gauge, needle sweeps into red and trembles. */
const GaugeCentre: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const cx = 960, cy = 720, r = 380;
  const arc = (a0: number, a1: number) => { const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}`; };
  const sweep = ease(f, 10, 36, 0, 150, EASE.inOut);
  const tremble = f > 36 ? Math.sin(f * 2.4) * 3 : 0;
  const redPulse = f > 36 ? 0.7 + 0.3 * Math.sin(f / 4) : 0.5;
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="The shift" />
    <Label text="Exam difficulty" x={560} y={190} w={800} align="center" size={34} delay={0} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080" fill="none" strokeWidth="46" strokeLinecap="butt">
      <path d={arc(180, 240)} stroke={C.signal} opacity={ease(f, 0, 12)} /><path d={arc(244, 296)} stroke={C.amber} opacity={ease(f, 4, 14)} />
      <path d={arc(300, 360)} stroke={C.alarm} opacity={redPulse} />
      <g transform={`rotate(${sweep + tremble} ${cx} ${cy})`}><line x1={cx} y1={cy} x2={cx - 330} y2={cy} stroke={C.text} strokeWidth="14" strokeLinecap="round" /></g>
      <circle cx={cx} cy={cy} r="30" fill={C.text} />
    </svg>
    <div style={{ position: "absolute", left: 1540, top: 360, background: C.amber, color: C.ink, font: `700 44px ${FONT_HEAD}`, borderRadius: 14, padding: "8px 26px", transform: "rotate(6deg)", opacity: ease(f, 20, 30) }}>NEW</div>
    <Headline text="So difficult." size={110} x={80} y={800} w={1760} align="center" hl={["difficult"]} delay={20} />
  </>);
};

/** Block 27: funnel rejects most dots; a few pass to the QUALITY shield. */
const FunnelCheck: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const dots = Array.from({ length: 22 }, (_, i) => i);
  return (<>
    <Background accent={C.signal} glowX="75%" />
    <Kicker text="The shift" />
    <Headline text="Why? They want quality." size={100} x={80} y={150} w={1760} hl={["quality"]} hlColor={C.signal} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080">
      <polygon points="180,360 980,360 700,700 460,700" fill="none" stroke={C.line} strokeWidth="8" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(f, 0, 18)} />
      <line x1="580" y1="700" x2="580" y2="900" stroke={C.line} strokeWidth="8" opacity={ease(f, 10, 20)} />
      {dots.map((i) => {
        const pass = i % 5 === 0, t0 = 8 + i * 3.4, t = Math.min(1, Math.max(0, (f - t0) / 38));
        const x0 = 250 + ((i * 197) % 660);
        if (f < t0) return null;
        const y = pass ? 330 + t * 560 : 330 + Math.min(1, t * 1.6) * 190;
        const x = pass ? x0 + (580 - x0) * Math.min(1, t * 1.4) : x0;
        const rej = !pass && t > 0.55;
        return <circle key={i} cx={x} cy={y} r="14" fill={rej ? C.alarm : pass && t > 0.8 ? C.signal : C.mist} opacity={rej ? Math.max(0, 1 - (t - 0.55) * 4) : 1} />;
      })}
    </svg>
    <div style={{ position: "absolute", left: 1250, top: 400, opacity: ease(f, 14, 26), transform: `scale(${1 + 0.03 * Math.sin(f / 5)})` }}><ShieldIcon size={380} /></div>
    <Label text="Quality" x={1180} y={800} w={520} align="center" size={44} color={C.signal} delay={20} />
  </>);
};

/** Block 28: Germany card, arrow with a red cross, Canada card. */
const ArrowBetweenCards: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const shake = f >= 40 && f < 46 ? (f % 2 ? 8 : -8) : 0;
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="The shift" />
    <Headline text="Don't become Canada." size={110} x={80} y={160} w={1760} hl={["Canada"]} />
    <div style={{ position: "absolute", left: 120 - (1 - ease(f, 4, 20)) * 600, top: 400, width: 600, height: 380, borderRadius: 30, background: C.panel, border: `6px solid ${C.signal}` }}>
      <div style={{ position: "absolute", left: 40, top: 50 }}><ShieldIcon size={140} /></div>
      <div style={{ position: "absolute", left: 40, top: 230, font: `700 80px ${FONT_HEAD}`, color: C.text }}>Germany</div>
    </div>
    <svg style={{ position: "absolute", left: 700, top: 440 }} width="520" height="300" fill="none" stroke={C.mist} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 160 Q260 20 480 160" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(f, 14, 30)} /><path d="M420 110 L486 162 L408 190" opacity={ease(f, 28, 34)} />
      <g opacity={ease(f, 36, 44)} stroke={C.alarm} strokeWidth="18"><path d="M200 70 L320 190 M320 70 L200 190" /></g>
    </svg>
    <div style={{ position: "absolute", left: 1220 + (1 - ease(f, 8, 24)) * 600 + shake, top: 400, width: 600, height: 380, borderRadius: 30, background: C.panel, border: `6px solid ${C.alarm}`, transform: "rotate(4deg)" }}>
      <div style={{ position: "absolute", left: 40, top: 50, transform: `scale(${1 + 0.05 * Math.sin(f / 4)})` }}><WarnIcon size={140} /></div>
      <div style={{ position: "absolute", left: 40, top: 230, font: `700 80px ${FONT_HEAD}`, color: C.text }}>Canada</div>
    </div>
  </>);
};

/** Block 29: document stack, scanner sweep, FAKE stamp, magnifier. */
const DocumentStackScan: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const scan = ((f - 20) % 40 + 40) % 40 / 40;
  const stamp = ease(f, 42, 50, 2, 1, EASE.snap);
  const sh = f >= 42 && f < 48 ? (f % 2 ? 8 : -8) : 0;
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="The shift" />
    <Headline text="Fake documents. Caught." size={100} x={80} y={150} w={1760} hl={["Fake", "Caught"]} />
    {[0, 1, 2, 3, 4].map((i) => { const t = ease(f, 2 + i * 3, 18 + i * 3); return <Sheet key={i} x={700 + i * 14 + sh} y={640 - i * 70 - (1 - t) * 200} w={520} h={340} color={i === 4 ? C.amber : C.line} rows={3} op={t} />; })}
    {f >= 20 && <div style={{ position: "absolute", left: 640, top: 330 + scan * 480, width: 640, height: 8, background: C.amber, boxShadow: `0 0 24px ${C.amber}`, opacity: f < 66 ? 1 : 0.0 }} />}
    <div style={{ position: "absolute", left: 800 + sh, top: 380, border: `10px solid ${C.alarm}`, borderRadius: 16, padding: "6px 30px", font: `700 110px ${FONT_HEAD}`, color: C.alarm, transform: `rotate(-12deg) scale(${stamp})`, opacity: ease(f, 42, 48) }}>FAKE</div>
    <div style={{ position: "absolute", left: 1330 + Math.sin(f / 9) * 16, top: 350 + scan * 300, opacity: ease(f, 14, 26) }}><MagnifierIcon size={260} /></div>
  </>);
};

/** Block 30: Canada's gate closes; Germany's lane stays open. */
const GateClosing: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const close = ease(f, 6, 24, 0, 1, EASE.inOut);
  const shake = f >= 24 && f < 30 ? (f % 2 ? 6 : -6) : 0;
  return (<>
    <Background accent={C.alarm} glowX="30%" />
    <Kicker text="The shift" />
    <Headline text="Canada closed its doors." size={100} x={80} y={150} w={1760} hl={["closed"]} />
    <div style={{ position: "absolute", left: 80 + shake, top: 330, width: 780, height: 560 }}>
      <div style={{ position: "absolute", left: -(1 - close) * 390, top: 0, width: 390, height: 560, background: C.panel, border: `6px solid ${C.alarm}`, borderRadius: "28px 0 0 28px" }} />
      <div style={{ position: "absolute", left: 390 + (1 - close) * 390, top: 0, width: 390, height: 560, background: C.panel, border: `6px solid ${C.alarm}`, borderRadius: "0 28px 28px 0" }} />
      <div style={{ position: "absolute", left: 290, top: 150, opacity: ease(f, 24, 30), transform: `scale(${ease(f, 24, 32, 1.4, 1, EASE.snap)})` }}><LockIcon size={200} open={0} color={C.alarm} /></div>
      <div style={{ position: "absolute", left: 0, top: 590, width: 780, textAlign: "center", font: `600 36px ${FONT_HEAD}`, letterSpacing: "0.2em", color: C.mist }}>CANADA</div>
    </div>
    <div style={{ position: "absolute", left: 960, top: 330, width: 3, height: 560, background: C.line }} />
    {[0, 1, 2].map((row) => Array.from({ length: 5 }, (_, i) => {
      const x = 1020 + (((f * 8 + i * 150 + row * 60) % 720));
      return <svg key={`${row}-${i}`} style={{ position: "absolute", left: x, top: 370 + row * 150 }} width="70" height="50" fill="none" stroke={C.signal} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"><path d="M5 25 H60 M40 6 L62 25 L40 44" /></svg>;
    }))}
    <Label text="Germany: in control" x={1000} y={830} w={820} align="center" size={36} color={C.signal} delay={16} />
  </>);
};


// ---------- Blocks 31-40 ----------
const Env: React.FC<{ w: number; h: number; flap: number; color?: string }> = ({ w, h, flap, color = C.amber }) => (
  <svg width={w} height={h + 160} viewBox={`0 -160 ${w} ${h + 160}`} fill="none" stroke={color} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round">
    <rect x="5" y="5" width={w - 10} height={h - 10} rx="24" fill={C.panel} />
    <g style={{ transformOrigin: `${w / 2}px 5px`, transform: `scaleY(${1 - flap * 2})` }}><path d={`M5 5 L${w / 2} ${h * 0.55} L${w - 5} 5`} fill={`${color}22`} /></g>
    <path d={`M5 ${h - 5} L${w * 0.38} ${h * 0.5} M${w - 5} ${h - 5} L${w * 0.62} ${h * 0.5}`} />
  </svg>
);

/** Block 31: river of dots piles up against a wall that fills to FULL. */
const FloodWall: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const fill = ease(f, 10, 60, 0, 1);
  return (<>
    <Background accent={C.alarm} glowX="80%" />
    <Kicker text="The shift" />
    <Headline text="Not another Canada." size={110} x={80} y={150} w={1760} hl={["Canada"]} />
    <Label text="All applying" x={80} y={880} size={30} delay={4} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080">
      {Array.from({ length: 48 }, (_, i) => {
        const t0 = 4 + i * 1.6, t = Math.min(1, Math.max(0, (f - t0) / 46));
        if (f < t0) return null;
        const tx = 1380 - (i % 7) * 36 - Math.floor(i / 14) * 18, y = 360 + ((i * 97) % 480);
        return <circle key={i} cx={-40 + (tx + 40) * (1 - Math.pow(1 - t, 2))} cy={y} r="15" fill={t > 0.95 && fill > 0.8 ? C.alarm : C.mist} />;
      })}
    </svg>
    <div style={{ position: "absolute", left: 1500, top: 320, width: 150, height: 580, borderRadius: 24, background: C.panel, border: `6px solid ${C.line}`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 580 * fill, background: C.alarm, opacity: 0.55 + 0.25 * Math.sin(f / 4) }} />
    </div>
    <div style={{ position: "absolute", left: 1450, top: 920, width: 250, textAlign: "center", font: `700 56px ${FONT_HEAD}`, color: C.alarm, opacity: ease(f, 50, 60) }}>FULL</div>
  </>);
};

/** Block 32: scale tips toward the single shield. */
const ScaleBalance: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const th = (ease(f, 6, 30, 0, 11, EASE.snap) + (f > 34 ? Math.sin(f / 5) * 1.2 : 0)) * Math.PI / 180;
  const cx = 960, cy = 440, h = 480;
  const L = { x: cx - h * Math.cos(th), y: cy - h * Math.sin(th) }, R = { x: cx + h * Math.cos(th), y: cy + h * Math.sin(th) };
  const pan = (p: { x: number; y: number }) => <g><line x1={p.x} y1={p.y} x2={p.x - 150} y2={p.y + 230} stroke={C.mist} strokeWidth="6" /><line x1={p.x} y1={p.y} x2={p.x + 150} y2={p.y + 230} stroke={C.mist} strokeWidth="6" /><path d={`M${p.x - 190} ${p.y + 230} H${p.x + 190}`} stroke={C.text} strokeWidth="14" strokeLinecap="round" /></g>;
  return (<>
    <Background accent={C.signal} glowX="55%" />
    <Kicker text="The shift" />
    <Headline text="Quality, not quantity." size={104} x={80} y={140} w={1760} hl={["quality"]} hlColor={C.signal} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080" opacity={ease(f, 0, 10)}>
      <path d={`M${cx} ${cy} V930 M${cx - 150} 930 H${cx + 150}`} stroke={C.line} strokeWidth="14" strokeLinecap="round" />
      <line x1={L.x} y1={L.y} x2={R.x} y2={R.y} stroke={C.text} strokeWidth="14" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="22" fill={C.amber} />
      {pan(L)}{pan(R)}
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={L.x - 140 + (i % 7) * 46 + Math.sin(f / 5 + i) * 2} cy={L.y + 210 - Math.floor(i / 7) * 40} r="16" fill={C.mist} />)}
    </svg>
    <div style={{ position: "absolute", left: R.x - 110, top: R.y + 20, opacity: ease(f, 8, 20) }}><ShieldIcon size={220} /></div>
  </>);
};

/** Block 33: QUALITY -> TEST -> ENTRANCE with a pulse travelling along the arrows. */
const Pipeline: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const xs = [330, 960, 1590], cy = 560;
  const pulse = ((f - 18) / 50);
  const px = 330 + 1260 * Math.min(1, Math.max(0, pulse));
  const lit = (i: number) => px >= xs[i] - 5;
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="The shift" />
    <Headline text="Quality? Through a test." size={104} x={80} y={150} w={1760} hl={["test"]} hlColor={C.amber} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[0, 1].map((i) => <g key={i} stroke={C.mist} strokeWidth="10" opacity={ease(f, 8 + i * 6, 20 + i * 6)}><path d={`M${xs[i] + 190} ${cy} H${xs[i + 1] - 190}`} strokeDasharray="14 18" /><path d={`M${xs[i + 1] - 220} ${cy - 30} L${xs[i + 1] - 186} ${cy} L${xs[i + 1] - 220} ${cy + 30}`} /></g>)}
      {pulse > 0 && pulse < 1 && <circle cx={px} cy={cy} r="22" fill={C.text} />}
    </svg>
    {[{ t: "Quality", c: C.mist, i: <ShieldIcon size={170} color={C.mist} /> }, { t: "Test", c: C.amber, i: <svg width="170" height="170" viewBox="0 0 280 280" fill="none" stroke={C.amber} strokeWidth="14" strokeLinecap="round"><rect x="50" y="30" width="180" height="220" rx="24" fill={`${C.amber}1F`} /><path d="M90 90 H190 M90 140 H190 M90 190 H150" /></svg> }, { t: "Entrance", c: C.signal, i: <svg width="170" height="170" viewBox="0 0 280 280" fill="none" stroke={C.signal} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><path d="M70 250 V60 Q70 30 100 30 H180 Q210 30 210 60 V250 Z" fill={`${C.signal}1F`} /><circle cx="170" cy="150" r="10" fill={C.signal} /></svg> }].map((n, i) => {
      const t = ease(f, 4 + i * 5, 20 + i * 5, 0, 1, EASE.snap);
      const on = lit(i);
      return (
        <div key={i} style={{ position: "absolute", left: xs[i] - 190, top: cy - 190, width: 380, height: 380, transform: `scale(${t * (on ? 1.06 : 1)})` }}>
          <Ring cx={190} cy={190} r={170} color={on ? n.c : C.line} sw={10} draw={1} />
          <div style={{ position: "absolute", left: 105, top: 90 }}>{n.i}</div>
          <div style={{ position: "absolute", left: 0, top: 410, width: 380, textAlign: "center", font: `700 52px ${FONT_HEAD}`, color: on ? n.c : C.mist }}>{n.t}</div>
        </div>
      );
    })}
  </>);
};

/** Block 34: tick on the exam, then the admission letter opens. */
const SheetToLetter: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const flap = ease(f, 36, 50, 0, 0.5);
  const card = ease(f, 44, 62, 0, 170);
  return (<>
    <Background accent={C.signal} glowX="70%" />
    <Kicker text="The shift" />
    <Headline text="Pass the test. Get admission." size={100} x={80} y={150} w={1760} hl={["admission"]} hlColor={C.signal} />
    <Sheet x={110 - (1 - ease(f, 0, 14)) * 400} y={400} w={430} h={520} color={C.amber} rows={5} tick={f > 10 ? 4 : -1} rot={-3} />
    <div style={{ position: "absolute", left: 360, top: 360 }}><CheckMark size={190} p={ease(f, 10, 24)} /></div>
    <svg style={{ position: "absolute", left: 560, top: 440 }} width="500" height="300" fill="none" stroke={C.mist} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"><path d="M20 180 Q250 20 470 150" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(f, 14, 32)} /><path d="M410 100 L476 154 L400 190" opacity={ease(f, 30, 36)} /></svg>
    <div style={{ position: "absolute", left: 1090 + (1 - ease(f, 20, 36)) * 500, top: 300 }}>
      <div style={{ position: "absolute", left: 60, top: 160 - card, width: 560, height: 300, borderRadius: 18, background: C.text, color: C.ink, font: `700 48px/300px ${FONT_HEAD}`, textAlign: "center", opacity: ease(f, 44, 54) }}>ADMISSION ✓</div>
      <div style={{ position: "absolute", left: 0, top: 120 }}><Env w={680} h={420} flap={flap} /></div>
      <div style={{ position: "absolute", left: 292, top: 270, width: 100, height: 100, borderRadius: 50, background: C.amber, opacity: f < 44 ? 1 : Math.max(0, 1 - (f - 44) / 6), transform: `scale(${1 + 0.05 * Math.sin(f / 4)})` }} />
    </div>
  </>);
};

/** Block 35: letter is not a visa. */
const LetterVisa: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const sh = f >= 30 && f < 36 ? (f % 2 ? 8 : -8) : 0;
  return (<>
    <Background accent={C.alarm} glowX="70%" />
    <Kicker text="The fork" />
    <Headline text="Admission isn't a visa." size={110} x={80} y={150} w={1760} hl={["visa"]} />
    <div style={{ position: "absolute", left: 110 - (1 - ease(f, 0, 16)) * 500, top: 400, opacity: f > 30 ? 0.5 : 1 }}>
      <Env w={600} h={360} flap={0.1} color={C.signal} />
      <div style={{ position: "absolute", left: 220, top: 230, font: `700 80px ${FONT_HEAD}`, color: C.signal }}>✓</div>
      <div style={{ position: "absolute", left: 0, top: 560, width: 600, textAlign: "center", font: `600 36px ${FONT_HEAD}`, letterSpacing: "0.2em", color: C.mist }}>ADMISSION</div>
    </div>
    <div style={{ position: "absolute", left: 800, top: 570, width: 120, textAlign: "center", font: `700 56px ${FONT_HEAD}`, color: C.mist, opacity: ease(f, 8, 18) }}>VS</div>
    <div style={{ position: "absolute", left: 1010 + (1 - ease(f, 4, 20)) * 500 + sh, top: 400, width: 790, height: 480, borderRadius: 32, background: C.panel, border: `6px solid ${C.line}`, transform: `rotate(${f > 30 ? 5 : 0}deg)` }}>
      <div style={{ position: "absolute", left: 50, top: 40, font: `700 54px ${FONT_HEAD}`, color: C.text, letterSpacing: "0.15em" }}>VISA</div>
      <div style={{ position: "absolute", left: 50, top: 140, width: 200, height: 250, borderRadius: 18, border: `6px dashed ${C.line}` }} />
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 300, top: 160 + i * 70, width: 420 - i * 80, height: 16, borderRadius: 8, background: C.line }} />)}
      <div style={{ position: "absolute", left: 120, top: 170, border: `10px solid ${C.alarm}`, borderRadius: 16, padding: "4px 28px", font: `700 100px ${FONT_HEAD}`, color: C.alarm, transform: `rotate(-12deg) scale(${ease(f, 28, 36, 1.8, 1, EASE.snap)})`, opacity: ease(f, 28, 34) }}>NO VISA</div>
    </div>
  </>);
};

/** Block 36: road forks into PRIVATE and PUBLIC. */
const ForkSplit: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const t1 = ease(f, 4, 22), t2 = ease(f, 18, 36);
  const walk = ease(f, 10, 36, 0, 1);
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="The fork" />
    <Headline text="Private or public?" size={110} x={80} y={150} w={1760} align="center" hl={["Private", "public"]} hlColor={C.amber} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080" fill="none" strokeLinecap="round">
      <path d="M960 1000 V640" stroke={C.line} strokeWidth="60" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t1} />
      <path d="M960 640 Q900 520 480 380" stroke={f % 40 < 20 ? C.amber : C.line} strokeWidth="60" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t2} />
      <path d="M960 640 Q1020 520 1440 380" stroke={f % 40 >= 20 ? C.signal : C.line} strokeWidth="60" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t2} />
      <circle cx="960" cy={1000 - 330 * walk} r="20" fill={C.text} opacity={f < 40 ? 1 : 0.0} />
    </svg>
    <div style={{ position: "absolute", left: 860, top: 420 + Math.sin(f / 8) * 12, width: 200, textAlign: "center", font: `700 180px ${FONT_HEAD}`, color: C.text, opacity: ease(f, 20, 30) }}>?</div>
    <Label text="Private" x={260} y={440} w={420} align="center" size={52} color={C.amber} delay={26} />
    <Label text="Public" x={1240} y={440} w={420} align="center" size={52} color={C.signal} delay={30} />
  </>);
};

/** Block 37: question mark with orbiting chips. */
const QuestionChips: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const sc = ease(f, 0, 14, 0.6, 1, EASE.snap);
  const chip = (t: string, c: string, a: number) => { const ang = a + f / 22; const x = 960 + 560 * Math.cos(ang), y = 560 + 260 * Math.sin(ang); return <div style={{ position: "absolute", left: x - 230, top: y - 40, width: 460, height: 80, borderRadius: 40, border: `5px solid ${c}`, background: C.panel, textAlign: "center", font: `700 34px/70px ${FONT_HEAD}`, letterSpacing: "0.1em", color: c, opacity: ease(f, 8, 20) }}>{t}</div>; };
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="The fork" />
    <Headline text="Why go private at all?" size={100} x={80} y={150} w={1760} hl={["private"]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 660, top: 280, width: 600, height: 600, transform: `scale(${sc * (1 + 0.025 * Math.sin(f / 5))})` }}>
      <Ring cx={300} cy={300} r={270} color={C.amber} sw={8} dash="4 22" rot={0.8} />
      <div style={{ position: "absolute", left: 0, top: 70, width: 600, textAlign: "center", font: `700 420px/1 ${FONT_HEAD}`, color: C.text }}>?</div>
    </div>
    {chip("PRIVATE UNIVERSITY", C.amber, 0)}
    {chip("GERMANY", C.mist, Math.PI)}
  </>);
};

/** Block 38: signpost with blank swinging signs. */
const SignpostLeft: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const grow = ease(f, 0, 14);
  const sw = (k: number) => Math.sin(f / 9 + k) * 6;
  const sign = (y: number, dir: number, k: number, c: string) => (
    <g transform={`rotate(${sw(k)} 380 ${y})`}><path d={dir > 0 ? `M380 ${y - 50} H640 L710 ${y} L640 ${y + 50} H380 Z` : `M380 ${y - 50} H120 L50 ${y} L120 ${y + 50} H380 Z`} fill={C.panel} stroke={c} strokeWidth="8" strokeLinejoin="round" /></g>
  );
  return (<>
    <Background accent={C.amber} glowX="30%" />
    <Kicker text="The fork" />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080" fill="none">
      <rect x="368" y={900 - 640 * grow} width="24" height={640 * grow} rx="10" fill={C.line} />
      {grow > 0.6 && <>{sign(380, 1, 0, C.amber)}{sign(520, -1, 1.5, C.mist)}{sign(660, 1, 3, C.alarm)}</>}
    </svg>
    <Headline text="I don't" size={150} x={940} y={330} w={900} />
    <Headline text="know." size={150} x={940} y={490} w={900} hl={["know"]} hlColor={C.amber} delay={6} />
    <Label text="Why pay for it?" x={940} y={700} size={40} delay={26} />
  </>);
};

/** Block 39: price tag swings, EUR 0 tuition. */
const PriceTag: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const drop = ease(f, 0, 16, -500, 0, EASE.snap);
  const swing = Math.sin(f / 9) * 8 * (f > 12 ? 1 : 0);
  const v = Math.round(ease(f, 10, 40, 4000, 0));
  const sp = ease(f, 30, 60, -300, 1700, EASE.inOut);
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The fork" />
    <Label text="Public university" x={80} y={190} size={40} delay={4} />
    <div style={{ position: "absolute", left: 600, top: -400 + drop, width: 720, height: 1000, transform: `rotate(${swing}deg)`, transformOrigin: "50% 400px" }}>
      <div style={{ position: "absolute", left: 357, top: 0, width: 6, height: 400, background: C.mist }} />
      <div style={{ position: "absolute", left: 0, top: 400, width: 720, height: 460, borderRadius: 40, background: C.panel, border: `10px solid ${C.signal}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 330, top: 30, width: 60, height: 60, borderRadius: 30, border: `8px solid ${C.signal}` }} />
        <div style={{ position: "absolute", left: 0, top: 110, width: 720, textAlign: "center", font: `700 190px ${FONT_HEAD}`, color: C.text }}>€{v}</div>
        <div style={{ position: "absolute", left: 0, top: 340, width: 720, textAlign: "center", font: `600 44px ${FONT_HEAD}`, letterSpacing: "0.2em", color: C.signal }}>TUITION</div>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: sp - 700, width: 90, background: "rgba(255,255,255,.14)", transform: "skewX(-20deg)" }} />
      </div>
    </div>
    <div style={{ position: "absolute", right: 80 + (1 - ease(f, 56, 72)) * 400, top: 800, opacity: ease(f, 56, 68), background: C.panel, border: `4px solid ${C.amber}`, borderRadius: 40, padding: "10px 34px", font: `700 40px ${FONT_HEAD}`, color: C.amber, letterSpacing: "0.08em" }}>HIGH CGPA</div>
  </>);
};

/** Block 40: CGPA meter fills, arrow to the university whose door opens. */
const MeterBuilding: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const fill = ease(f, 6, 36);
  const door = ease(f, 36, 54);
  return (<>
    <Background accent={C.signal} glowX="70%" />
    <Kicker text="The fork" />
    <Headline text="High CGPA, public university." size={92} x={80} y={150} w={1760} hl={["High", "CGPA"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 200, top: 330, width: 150, height: 570, borderRadius: 30, border: `6px solid ${C.line}`, background: C.panel, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 570 * fill, background: C.signal }} />
      {[0.25, 0.5, 0.75].map((t) => <div key={t} style={{ position: "absolute", left: 20, right: 20, bottom: 570 * t, height: 4, background: C.ink, opacity: 0.4 }} />)}
    </div>
    <Label text="CGPA" x={150} y={920} w={250} align="center" size={36} delay={4} />
    <div style={{ position: "absolute", left: 380, top: 330 + (1 - fill) * 480, font: `700 50px ${FONT_HEAD}`, color: C.signal, opacity: ease(f, 30, 40) }}>HIGH</div>
    {["A", "A", "A"].map((g, i) => <div key={i} style={{ position: "absolute", left: 470 + i * 90, top: 700 - ease(f, 34 + i * 4, 60, 0, 220) , opacity: ease(f, 34 + i * 4, 44) * (1 - ease(f, 60, 80)), font: `700 60px ${FONT_HEAD}`, color: C.amber }}>{g}</div>)}
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080" fill="none" stroke={C.signal} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
      <path d="M420 640 H920" strokeDasharray="14 20" opacity={ease(f, 20, 34)} /><path d="M880 604 L930 640 L880 676" opacity={ease(f, 28, 36)} />
      <g transform={`translate(1050 380) scale(${ease(f, 16, 32, 0.6, 1, EASE.snap)})`} style={{ transformOrigin: "400px 300px" }}>
        <path d="M0 160 L400 0 L800 160 Z" fill={`${C.signal}1F`} /><path d="M40 200 H760 M70 230 V500 M230 230 V500 M570 230 V500 M730 230 V500 M20 520 H780" />
        <rect x="330" y={330 - 0} width="140" height="190" rx="14" fill={C.ink} stroke={C.signal} />
        <rect x="330" y="330" width={140 * (1 - door * 0.7)} height="190" fill={C.signal} opacity={0.3 + 0.5 * door} stroke="none" />
      </g>
    </svg>
  </>);
};


// ---------- Blocks 41-50 ----------
const Chip: React.FC<{ x: number; y: number; w: number; t: string; c: string; op?: number; sc?: number; size?: number }> = ({ x, y, w, t, c, op = 1, sc = 1, size = 40 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: 100, borderRadius: 50, border: `6px solid ${c}`, background: C.panel, textAlign: "center", font: `700 ${size}px/88px ${FONT_HEAD}`, letterSpacing: "0.06em", color: c, opacity: op, transform: `scale(${sc})` }}>{t}</div>
);

/** Block 41: low CGPA -> student dot walks down stairs to the PRIVATE door. */
const StairsDown: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const n = 8, sx = 140, sy = 330, dx = 120, dy = 70;
  const walk = ease(f, 14, 78, 0, n - 1, EASE.inOut);
  const k = Math.floor(walk), fr = walk - k;
  const px = sx + (k + fr) * dx + 50, py = sy + (k + fr) * dy - 36 - Math.abs(Math.sin(walk * Math.PI)) * 14;
  return (<>
    <Background accent={C.amber} glowX="75%" />
    <Kicker text="The fork" />
    <Headline text="No CGPA? Private it is." size={104} x={80} y={150} w={1760} hl={["Private"]} hlColor={C.amber} />
    {Array.from({ length: n }, (_, i) => { const t = ease(f, 2 + i * 1.5, 14 + i * 1.5); return <div key={i} style={{ position: "absolute", left: sx + i * dx, top: sy + i * dy + (1 - t) * -60, width: dx + 40, height: 16 + (n - i) * 0 + 150, background: C.panel, borderTop: `8px solid ${C.line}`, opacity: t }} />; })}
    <div style={{ position: "absolute", left: px - 22, top: py - 22, width: 44, height: 44, borderRadius: 22, background: C.text }} />
    <div style={{ position: "absolute", left: 1250, top: 600, width: 260, height: 380, borderRadius: "24px 24px 0 0", border: `8px solid ${C.amber}`, background: `${C.amber}${Math.round(20 + 60 * ease(f, 40, 78)).toString(16).padStart(2, "0")}`, opacity: ease(f, 8, 20) }}>
      <div style={{ position: "absolute", left: 20, top: 30, width: 220, textAlign: "center", font: `700 40px ${FONT_HEAD}`, color: C.amber, letterSpacing: "0.1em" }}>PRIVATE</div>
    </div>
    <div style={{ position: "absolute", left: 1600, top: 300, width: 110, height: 330, borderRadius: 24, border: `6px solid ${C.line}`, background: C.panel, overflow: "hidden", opacity: ease(f, 4, 14) }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 66 + Math.sin(f / 3) * 4, background: C.alarm }} />
    </div>
    <Label text="CGPA" x={1560} y={650} w={190} align="center" size={30} delay={8} />
  </>);
};

/** Block 42: the tuition range counter. */
const PriceRange: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const v = f < 34 ? ease(f, 6, 34, 0, 15000) : ease(f, 44, 64, 15000, 20000, EASE.inOut);
  const done = f >= 64;
  const txt = done ? "€15,000-20,000" : `€${Math.round(v).toLocaleString("en-US")}`;
  const pos = 560 + 800 * ease(f, 44, 64, 0, 1);
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="The fork" />
    <Headline text="15,000-20,000 euros in tuition." size={90} x={80} y={150} w={1760} hl={["15,000-20,000"]} />
    <div style={{ position: "absolute", left: 160, top: 380, width: 1600, textAlign: "center", whiteSpace: "nowrap", font: `700 ${done ? 150 : 170}px ${FONT_HEAD}`, color: C.alarm, fontVariantNumeric: "tabular-nums" }}>{txt}</div>
    <div style={{ position: "absolute", left: 560, top: 640, width: 800, height: 12, background: C.line, borderRadius: 6 }} />
    <div style={{ position: "absolute", left: 560, top: 640, width: (pos - 560) + 0, height: 12, background: C.alarm, borderRadius: 6 }} />
    <div style={{ position: "absolute", left: pos - 18, top: 622, width: 36, height: 36, borderRadius: 18, background: C.text }} />
    <Label text="15,000" x={460} y={680} w={200} align="center" size={32} delay={14} />
    <Label text="20,000" x={1260} y={680} w={200} align="center" size={32} delay={20} />
    {Array.from({ length: 7 }, (_, i) => { const t = ease(f, 6 + i * 5, 18 + i * 5); return <div key={i} style={{ position: "absolute", left: 150 + (i % 2) * 14, top: 850 - i * 38 + (1 - t) * -100, width: 190, height: 30, borderRadius: 15, background: C.amber, border: `4px solid ${C.ink}`, opacity: t }} />; })}
    <svg style={{ position: "absolute", left: 1560, top: 760 }} width="240" height="240" viewBox="0 0 280 280" fill="none" stroke={C.mist} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, 10, 24)}>
      <rect x="30" y="80" width="220" height="150" rx="26" fill={`${C.mist}1F`} /><path d={`M40 80 L${80 - ease(f, 20, 40) * 20} ${40 - ease(f, 20, 40) * 14} L240 80`} /><circle cx="200" cy="155" r="14" fill={C.mist} />
    </svg>
  </>);
};

/** Block 43: STUDY + LEARN GERMAN = extra cost. */
const PlusEquation: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const rot = ease(f, 30, 50, 0, 90);
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="The fork" />
    <Headline text="Study and learn German." size={104} x={80} y={150} w={1760} hl={["learn", "German"]} hlColor={C.signal} />
    <Chip x={80 - (1 - ease(f, 4, 20)) * 500} y={480} w={540} t="STUDY IN GERMANY" c={C.amber} />
    <div style={{ position: "absolute", left: 650, top: 440, width: 100, textAlign: "center", font: `700 150px ${FONT_HEAD}`, color: C.text, transform: `rotate(${rot}deg) scale(${ease(f, 12, 24, 0.4, 1, EASE.snap)})`, opacity: ease(f, 12, 20) }}>+</div>
    <Chip x={780 + (1 - ease(f, 6, 22)) * 500} y={480} w={540} t="LEARN GERMAN" c={C.signal} />
    <div style={{ position: "absolute", left: 1350, top: 440, width: 80, textAlign: "center", font: `700 150px ${FONT_HEAD}`, color: C.text, opacity: ease(f, 30, 38) }}>=</div>
    <Chip x={1450} y={480} w={380} t="+ EXTRA COST" c={C.alarm} op={ease(f, 34, 46)} sc={ease(f, 34, 48, 0.7, 1 + 0.03 * Math.sin(f / 4), EASE.snap)} size={32} />
    <svg style={{ position: "absolute", left: 140, top: 640 + Math.sin(f / 8) * 8 }} width="160" height="160" viewBox="0 0 280 280" fill="none" stroke={C.amber} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><path d="M40 60 Q90 40 140 70 Q190 40 240 60 V220 Q190 200 140 230 Q90 200 40 220 Z" fill={`${C.amber}1F`} /></svg>
    <svg style={{ position: "absolute", left: 1000, top: 640 + Math.sin(f / 8 + 1) * 8 }} width="160" height="160" viewBox="0 0 280 280" fill="none" stroke={C.signal} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><path d="M40 50 H240 V190 H130 L70 240 V190 H40 Z" fill={`${C.signal}1F`} /></svg>
  </>);
};

/** Block 44: megaphone streams arrows at private-university cards. */
const MegaphoneArrows: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="The fork" />
    <Headline text="Consultants pushing private schools." size={90} x={80} y={150} w={1760} hl={["private"]} hlColor={C.alarm} />
    <div style={{ position: "absolute", left: 110, top: 470, transform: `scale(${ease(f, 0, 14, 0.6, 1, EASE.snap)})`, transformOrigin: "left center" }}>
      <svg width="300" height="300" viewBox="0 0 280 280" fill="none" stroke={C.amber} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><path d="M40 110 H100 L210 50 V230 L100 170 H40 Z" fill={`${C.amber}1F`} /><path d="M70 170 L90 240 H130 L115 175" /></svg>
      {[0, 1, 2].map((i) => { const t = ((f / 24) + i / 3) % 1; return <div key={i} style={{ position: "absolute", left: 240 + t * 90, top: 90, width: 120, height: 120, borderRadius: "50%", border: `6px solid ${C.amber}`, opacity: 1 - t, transform: `scale(${0.4 + t})` }} />; })}
    </div>
    <Label text="Consultants" x={110} y={800} w={300} size={34} color={C.amber} delay={8} />
    {[0, 1, 2, 3].map((r) => Array.from({ length: 3 }, (_, i) => {
      const x = 480 + (((f * 9 + i * 250 + r * 90) % 760));
      return <svg key={`${r}-${i}`} style={{ position: "absolute", left: x, top: 410 + r * 96 }} width="80" height="56" fill="none" stroke={C.alarm} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, 4 + r * 3, 14 + r * 3)}><path d="M5 28 H66 M44 8 L68 28 L44 48" /></svg>;
    }))}
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 1300 + i * 30, top: 400 + i * 70 + (1 - ease(f, 6 + i * 4, 20 + i * 4)) * -200, width: 500, height: 330, borderRadius: 28, background: C.panel, border: `6px solid ${C.alarm}`, opacity: ease(f, 6 + i * 4, 18 + i * 4), transform: `scale(${1 + (f % 20 < 4 ? 0.01 : 0)})` }}>{i === 2 && <div style={{ position: "absolute", left: 40, top: 100, width: 420, textAlign: "center", font: `700 56px/1.15 ${FONT_HEAD}`, color: C.text }}>PRIVATE<br />UNIVERSITY</div>}</div>)}
  </>);
};

/** Block 45: stop sign slams in, cards tumble away. */
const StopSign: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const sc = ease(f, 2, 10, 1.6, 1, EASE.snap);
  const oct = Array.from({ length: 8 }, (_, i) => { const a = (Math.PI / 4) * i + Math.PI / 8; return `${300 + 280 * Math.cos(a)},${300 + 280 * Math.sin(a)}`; }).join(" ");
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="The fork" />
    <Headline text="Tell them no." size={110} x={80} y={150} w={1760} hl={["no"]} />
    {[0, 1, 2].map((i) => { const t = ease(f, 6 + i * 6, 56 + i * 6, 0, 1, EASE.in); return <div key={i} style={{ position: "absolute", left: 120 + i * 40 - t * 300, top: 380 + i * 120 + t * 420, width: 440, height: 180, borderRadius: 24, background: C.panel, border: `5px solid ${C.mist}`, transform: `rotate(${-12 * t}deg)`, opacity: 1 - t * 0.8, font: `700 36px/170px ${FONT_HEAD}`, textAlign: "center", color: C.mist }}>PRIVATE UNIVERSITY</div>; })}
    <div style={{ position: "absolute", left: 660, top: 260, width: 600, height: 600, transform: `scale(${sc})` }}>
      {[0, 1].map((i) => { const t = (((f - 8) / 36) + i * 0.5) % 1; return f > 8 ? <div key={i} style={{ position: "absolute", left: 300 - 300 * (1 + t), top: 300 - 300 * (1 + t), width: 600 * (1 + t), height: 600 * (1 + t), borderRadius: "50%", border: `6px solid ${C.alarm}`, opacity: (1 - t) * 0.6 }} /> : null; })}
      <svg width="600" height="600"><polygon points={oct} fill={C.alarm} stroke={C.text} strokeWidth="14" strokeLinejoin="round" /><text x="300" y="360" textAnchor="middle" fontFamily="Space Grotesk" fontWeight="700" fontSize="190" fill={C.text}>NO</text></svg>
    </div>
    <div style={{ position: "absolute", left: 1400, top: 500, opacity: ease(f, 36, 48) }}><CheckMark size={110} p={ease(f, 38, 52)} /></div>
    <Label text="No benefit" x={1400} y={640} size={40} delay={42} />
  </>);
};

/** Block 46: ledger of costs, zero benefit. */
const Ledger: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const rows = [{ t: "Learn German", c: C.alarm, m: "−" }, { t: "Pay money", c: C.alarm, m: "−" }, { t: "Benefit", c: C.mist, m: "" }];
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="The fork" />
    <Headline text="No benefit. Just cost." size={104} x={80} y={150} w={1760} hl={["No", "benefit"]} />
    <div style={{ position: "absolute", left: 320, top: 330 + (1 - ease(f, 0, 16)) * 300, width: 1280, height: 600, borderRadius: 36, background: C.panel, border: `6px solid ${C.line}` }}>
      {rows.map((r, i) => {
        const t = ease(f, 8 + i * 5, 22 + i * 5);
        return (
          <div key={i} style={{ position: "absolute", left: 60, top: 50 + i * 180, width: 1160, height: 140, opacity: t, transform: `translateX(${(1 - t) * 80}px)`, borderBottom: i < 2 ? `3px solid ${C.line}` : "none" }}>
            <div style={{ position: "absolute", left: 0, top: 22, font: `700 70px ${FONT_HEAD}`, color: C.text }}>{r.t}</div>
            {i < 2 ? <div style={{ position: "absolute", right: 20, top: 8, font: `700 110px ${FONT_HEAD}`, color: C.alarm, opacity: f % 16 < 11 ? 1 : 0.5 }}>{r.m}</div>
              : <><div style={{ position: "absolute", right: 120, top: 52, width: 360, height: 30, borderRadius: 15, border: `5px dashed ${C.line}` }} /><div style={{ position: "absolute", right: 0, top: 0 }}><CrossMark size={120} p={ease(f, 34, 50)} /></div></>}
          </div>
        );
      })}
    </div>
  </>);
};

/** Block 47: globe with pins dropping on UK, US, Canada. */
const GlobePins: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const cx = 960, cy = 600, r = 300;
  const pins = [{ x: cx + 60, y: cy - 110, t: "UK", lx: 130 }, { x: cx - 170, y: cy - 10, t: "US", lx: -150 }, { x: cx - 120, y: cy - 150, t: "Canada", lx: -290 }];
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The fork" />
    <Headline text="UK, US, Canada instead." size={104} x={80} y={150} w={1760} hl={["UK", "US", "Canada"]} hlColor={C.signal} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080" fill="none" stroke={C.line} strokeWidth="6">
      <circle cx={cx} cy={cy} r={r} stroke={C.mist} opacity={ease(f, 0, 12)} />
      {[-0.6, -0.3, 0, 0.3, 0.6].map((k) => <ellipse key={k} cx={cx} cy={cy + k * r} rx={r * Math.sqrt(1 - k * k)} ry={22} />)}
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={cx} cy={cy} rx={Math.abs(r * Math.cos((i * 45 + f * 1.2) * Math.PI / 180))} ry={r} />)}
    </svg>
    {pins.map((p, i) => { const t = ease(f, 10 + i * 8, 24 + i * 8, 0, 1, EASE.snap); return (<React.Fragment key={i}>
      <div style={{ position: "absolute", left: p.x - 50, top: p.y - 130 - (1 - t) * 200, opacity: t }}><PinIcon size={100} color={C.signal} /></div>
      <div style={{ position: "absolute", left: p.x + p.lx, top: p.y - 90, font: `700 54px ${FONT_HEAD}`, color: C.signal, opacity: ease(f, 20 + i * 8, 30 + i * 8) }}>{p.t}</div>
    </React.Fragment>); })}
  </>);
};

/** Block 48: four country chips, glow running along, check mark. */
const ChipsRow: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const names = ["UK", "US", "CANADA", "AUSTRALIA"];
  const glow = ((f - 20) % 40) / 40 * 4;
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The fork" />
    <Headline text="English-speaking countries are open." size={92} x={80} y={150} w={1760} hl={["open"]} hlColor={C.signal} />
    {names.map((n, i) => {
      const t = ease(f, 6 + i * 4, 22 + i * 4, 0, 1, EASE.snap), on = f > 20 && Math.floor(glow) === i;
      return (<div key={i} style={{ position: "absolute", left: 100 + i * 400, top: 480 + (1 - t) * 160, opacity: t }}>
        <Chip x={0} y={0} w={360} t={n} c={on ? C.signal : C.mist} sc={on ? 1.06 : 1} />
        <div style={{ position: "absolute", left: 130, top: 130, width: 100, height: 70, borderRadius: 18, background: C.panel, border: `4px solid ${C.line}`, font: `700 34px/62px ${FONT_HEAD}`, textAlign: "center", color: f % 24 < 12 ? C.text : C.mist }}>EN</div>
      </div>);
    })}
    <div style={{ position: "absolute", left: 800, top: 780, opacity: ease(f, 44, 54) }}><CheckMark size={170} p={ease(f, 46, 62)} /></div>
  </>);
};

/** Block 49: CGPA with an echo; research icon right. */
const EchoCgpa: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const sc = ease(f, 0, 12, 1.5, 1, EASE.snap);
  return (<>
    <Background accent={C.signal} glowX="30%" />
    <Kicker text="The fork" />
    <Headline text="You need a good CGPA." size={100} x={80} y={150} w={1760} hl={["good", "CGPA"]} hlColor={C.signal} />
    {[0, 1, 2].map((i) => { const t = ((f - 10 - i * 18) / 40); return t > 0 && t < 1 ? <div key={i} style={{ position: "absolute", left: 80 - 80 * t, top: 420 - 60 * t, font: `700 ${300 + 160 * t}px/1 ${FONT_HEAD}`, color: "transparent", WebkitTextStroke: `4px ${C.signal}`, opacity: (1 - t) * 0.6 }}>CGPA</div> : null; })}
    <div style={{ position: "absolute", left: 80, top: 420, font: `700 300px/1 ${FONT_HEAD}`, color: C.signal, transform: `scale(${sc})`, transformOrigin: "left center" }}>CGPA</div>
    <div style={{ position: "absolute", left: 1330, top: 380 + Math.sin(f / 9) * 8, opacity: ease(f, 12, 26) }}>
      <svg width="360" height="360" viewBox="0 0 280 280" fill="none" stroke={C.amber} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><path d="M110 30 H170 M125 30 V110 L50 230 Q40 250 65 250 H215 Q240 250 230 230 L155 110 V30" fill={`${C.amber}1F`} />{[0, 1, 2].map((i) => { const t = (f / 40 + i / 3) % 1; return <circle key={i} cx={130 + i * 18} cy={210 - t * 90} r={7 - t * 3} fill={C.amber} stroke="none" opacity={1 - t} />; })}</svg>
    </div>
    <Label text="Public universities do research" x={1230} y={790} w={560} align="center" size={30} delay={26} />
  </>);
};

/** Block 50: profile card with an empty RESEARCH slot. */
const ProfileSlot: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const blink = f % 40 < 20;
  return (<>
    <Background accent={C.alarm} glowX="30%" />
    <Kicker text="The fork" />
    <Headline text="No research? No place." size={104} x={80} y={150} w={1760} hl={["No", "place"]} />
    <div style={{ position: "absolute", left: 100 - (1 - ease(f, 0, 16)) * 600, top: 380, width: 820, height: 520, borderRadius: 36, background: C.panel, border: `6px solid ${C.line}` }}>
      <div style={{ position: "absolute", left: 50, top: 50, width: 120, height: 120, borderRadius: 60, background: C.line }} />
      <div style={{ position: "absolute", left: 210, top: 70, width: 420, height: 26, borderRadius: 13, background: C.mist }} />
      <div style={{ position: "absolute", left: 210, top: 120, width: 280, height: 18, borderRadius: 9, background: C.line }} />
      <div style={{ position: "absolute", left: 50, top: 220, width: 300, height: 90, borderRadius: 45, border: `5px solid ${C.signal}`, font: `700 38px/80px ${FONT_HEAD}`, textAlign: "center", color: C.signal }}>CGPA ✓</div>
      <div style={{ position: "absolute", left: 50, top: 350, width: 720, height: 120, borderRadius: 28, border: `6px dashed ${blink ? C.alarm : C.line}`, font: `700 40px/108px ${FONT_HEAD}`, color: blink ? C.alarm : C.mist, paddingLeft: 40, letterSpacing: "0.1em" }}>RESEARCH<span style={{ opacity: blink ? 1 : 0 }}> |</span></div>
    </div>
    <div style={{ position: "absolute", left: 1040, top: 400, width: 780, font: `700 84px/1.1 ${FONT_HEAD}`, color: C.amber, opacity: ease(f, 14, 28), transform: `translateX(${(1 - ease(f, 14, 28)) * 80}px)` }}>How do you do research?</div>
    <div style={{ position: "absolute", left: 1400, top: 700 + Math.sin(f / 8) * 12, font: `700 200px ${FONT_HEAD}`, color: C.text, opacity: ease(f, 26, 38) }}>?</div>
  </>);
};


// ---------- Blocks 51-60 ----------
const BookFlask: React.FC<{ size: number; color?: string }> = ({ size, color = C.amber }) => (
  <svg width={size} height={size} viewBox="0 0 280 280" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><path d="M110 30 H170 M125 30 V110 L50 230 Q40 250 65 250 H215 Q240 250 230 230 L155 110 V30" fill={`${color}1F`} /></svg>
);

/** Block 51: browser window, cursor clicks SIGN UP. */
const BrowserSignup: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const rise = ease(f, 0, 16);
  const cx = ease(f, 28, 52, 1250, 960, EASE.inOut), cy = ease(f, 28, 52, 800, 640, EASE.inOut);
  const click = f >= 54;
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The fork" color={C.amber} />
    <Headline text="Start on a research platform." size={92} x={80} y={150} w={1760} hl={["research", "platform"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 410, top: 330 + (1 - rise) * 500, width: 1100, height: 620, borderRadius: 28, background: C.panel, border: `6px solid ${C.line}`, opacity: rise, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 90, background: C.ink, borderBottom: `4px solid ${C.line}` }}>
        <div style={{ position: "absolute", left: 30, top: 34, display: "flex", gap: 14 }}>{[C.alarm, C.amber, C.signal].map((c) => <div key={c} style={{ width: 22, height: 22, borderRadius: 11, background: c }} />)}</div>
        <div style={{ position: "absolute", left: 200, top: 20, width: 760, height: 50, borderRadius: 25, background: C.panel, border: `3px solid ${C.line}` }}><div style={{ width: 760 * ease(f, 8, 40), height: 6, marginTop: 41, background: C.signal, borderRadius: 3 }} /></div>
      </div>
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 100, top: 150 + i * 80, width: 700 - i * 120, height: 22, borderRadius: 11, background: C.line, opacity: ease(f, 14 + i * 5, 26 + i * 5) }} />)}
      <div style={{ position: "absolute", left: 300, top: 400, width: 500, height: 110, borderRadius: 55, background: click ? C.signal : C.panel, border: `6px solid ${C.signal}`, font: `700 52px/98px ${FONT_HEAD}`, textAlign: "center", color: click ? C.ink : C.signal, transform: `scale(${click && f < 60 ? 0.94 : 1})` }}>{click ? "✓ DONE" : "SIGN UP"}</div>
    </div>
    {click && f < 70 && <div style={{ position: "absolute", left: 960 - 80 * (1 - ease(f, 54, 70)), top: 610, width: 160, height: 160, borderRadius: "50%", border: `6px solid ${C.signal}`, opacity: 1 - ease(f, 54, 70), transform: `scale(${0.4 + ease(f, 54, 70)})`, marginLeft: -0 }} />}
    <svg style={{ position: "absolute", left: cx, top: cy, opacity: ease(f, 24, 32) }} width="60" height="80" viewBox="0 0 60 80"><path d="M6 4 L6 62 L22 48 L34 74 L44 70 L32 44 L54 44 Z" fill={C.text} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" /></svg>
    <Label text="Research platform" x={1560} y={440} size={28} delay={16} />
  </>);
};

/** Block 52: a new node joins the research group; discussion bubbles on the right. */
const NetworkBubble: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const cx = 520, cy = 600, r = 220;
  const nodes = Array.from({ length: 5 }, (_, i) => { const a = (i / 5) * Math.PI * 2 - Math.PI / 2 + f / 120; return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }; });
  const j = ease(f, 18, 46, 0, 1, EASE.inOut);
  const me = { x: 120 + (cx + r * Math.cos(-Math.PI / 2 + 2 * Math.PI * 0.1 + f / 120 * 0) - 120) * j, y: 300 + (cy + r - 300 - 40) * j };
  const tgt = { x: cx + 0, y: cy - r - 0 };
  const mx = 120 + (tgt.x + 110 - 120) * j, my = 300 + (tgt.y - 300) * j;
  return (<>
    <Background accent={C.signal} glowX="35%" />
    <Kicker text="The fork" color={C.amber} />
    <Headline text="Join a research group." size={104} x={80} y={150} w={1760} hl={["research", "group"]} hlColor={C.signal} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080">
      {nodes.map((n, i) => <line key={i} x1={n.x} y1={n.y} x2={nodes[(i + 1) % 5].x} y2={nodes[(i + 1) % 5].y} stroke={C.line} strokeWidth="6" opacity={ease(f, 8 + i * 3, 20 + i * 3)} />)}
      {nodes.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={26} fill={C.signal} opacity={ease(f, 4 + i * 3, 16 + i * 3)} />)}
      {f > 40 && nodes.slice(0, 2).map((n, i) => <line key={i} x1={mx} y1={my} x2={n.x} y2={n.y} stroke={C.amber} strokeWidth="6" strokeDasharray="10 10" opacity={ease(f, 40, 50)} />)}
      <circle cx={mx} cy={my} r={32} fill={C.amber} />
      {f > 44 && <circle cx={mx} cy={my} r={32 + (f - 44) * 2.4} fill="none" stroke={C.amber} strokeWidth="5" opacity={Math.max(0, 1 - (f - 44) / 24)} />}
    </svg>
    <div style={{ position: "absolute", left: cx - 80, top: cy - 90, opacity: ease(f, 6, 18) }}><BookFlask size={160} color={C.signal} /></div>
    {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 1150 + i * 140, top: 380 + i * 210 + (1 - ease(f, 20 + i * 8, 36 + i * 8)) * -120, width: 580, height: 170, borderRadius: 40, background: C.panel, border: `6px solid ${C.line}`, opacity: ease(f, 20 + i * 8, 32 + i * 8) }}>
      <div style={{ position: "absolute", left: 50, top: 66, display: "flex", gap: 16 }}>{[0, 1, 2].map((d) => <div key={d} style={{ width: 26, height: 26, borderRadius: 13, background: C.mist, transform: `translateY(${Math.sin(f / 5 + d + i) * 8}px)` }} />)}</div>
    </div>)}
    <Label text="Discussions" x={1150} y={320} size={30} delay={18} />
  </>);
};

/** Block 53: chat thread card and a 0 to 4 people counter. */
const ChatCounter: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters?.[0] ?? { from: 0, to: 4, display: "4" };
  const msgs = [{ w: 420, me: false }, { w: 340, me: true }, { w: 500, me: false }];
  return (<>
    <Background accent={C.signal} glowX="70%" />
    <Kicker text="The fork" color={C.amber} />
    <Headline text="Just start chatting." size={104} x={80} y={150} w={1760} hl={["chatting"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 100 - (1 - ease(f, 0, 16)) * 600, top: 340, width: 800, height: 580, borderRadius: 36, background: C.panel, border: `6px solid ${C.line}` }}>
      {msgs.map((m, i) => { const t = ease(f, 8 + i * 10, 20 + i * 10); return <div key={i} style={{ position: "absolute", [m.me ? "right" : "left"]: 40, top: 50 + i * 130 + (1 - t) * 40, width: m.w, height: 90, borderRadius: 45, background: m.me ? `${C.signal}33` : C.line, border: m.me ? `4px solid ${C.signal}` : "none", opacity: t }} />; })}
      <div style={{ position: "absolute", left: 40, top: 440, width: 200, height: 90, borderRadius: 45, background: C.line, opacity: ease(f, 36, 46), display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>{[0, 1, 2].map((d) => <div key={d} style={{ width: 20, height: 20, borderRadius: 10, background: C.mist, transform: `translateY(${Math.sin(f / 4 + d) * 7}px)` }} />)}</div>
    </div>
    <Counter from={c.from} to={c.to} display={c.display} x={1020} y={340} w={800} size={240} color={C.signal} frames={14} />
    <Label text="more people going to Germany" x={1020} y={620} w={800} align="center" size={34} color={C.text} delay={10} />
    {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 1090 + i * 170, top: 700, opacity: ease(f, 20 + i * 8, 32 + i * 8), transform: `scale(${ease(f, 20 + i * 8, 32 + i * 8, 0.5, 1, EASE.snap)})` }}><PinIcon size={120} color={C.signal} /></div>)}
  </>);
};

/** Block 54: dots fly in to form a ring tagged YOUR GROUP. */
const GroupRing: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const cx = 960, cy = 590, r = 260;
  const starts = [[200, 300], [1700, 320], [240, 900], [1700, 900], [960, 250]];
  const rot = f / 90;
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The fork" color={C.amber} />
    <Headline text="Start your own group." size={104} x={80} y={150} w={1760} hl={["your", "own", "group"]} hlColor={C.signal} />
    <Ring cx={cx} cy={cy} r={r + 70} color={C.signal} sw={6} dash="4 22" rot={0.8} draw={20} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080">
      {starts.map((st, i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2 + rot, t = ease(f, 4 + i * 3, 30 + i * 3);
        const x = st[0] + (cx + r * Math.cos(a) - st[0]) * t, y = st[1] + (cy + r * Math.sin(a) - st[1]) * t;
        const nx = starts[(i + 1) % 5], a2 = ((i + 1) / 5) * Math.PI * 2 - Math.PI / 2 + rot, t2 = ease(f, 4 + ((i + 1) % 5) * 3, 30 + ((i + 1) % 5) * 3);
        const x2 = nx[0] + (cx + r * Math.cos(a2) - nx[0]) * t2, y2 = nx[1] + (cy + r * Math.sin(a2) - nx[1]) * t2;
        return <g key={i}>{f > 34 && <line x1={x} y1={y} x2={x2} y2={y2} stroke={C.line} strokeWidth="6" opacity={ease(f, 34, 46)} />}<circle cx={x} cy={y} r={i === 0 ? 34 : 28} fill={i === 0 ? C.amber : C.signal} /></g>;
      })}
    </svg>
    <div style={{ position: "absolute", left: cx - 200, top: cy - 40, width: 400, textAlign: "center", font: `700 52px ${FONT_HEAD}`, letterSpacing: "0.12em", color: C.text, opacity: ease(f, 34, 46) }}>YOUR GROUP</div>
  </>);
};

/** Block 55: marker moves toward the LAST MOMENT flag. */
const DeadlineBar: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const x0 = 260, x1 = 1500, y = 620;
  const m = ease(f, 14, 84, 0, 1, EASE.inOut);
  const col = m < 0.5 ? C.signal : m < 0.8 ? C.amber : C.alarm;
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="The fork" color={C.amber} />
    <Headline text="Keep going until the last moment." size={90} x={80} y={150} w={1760} hl={["last", "moment"]} hlColor={C.alarm} />
    <svg style={{ position: "absolute", left: 80, top: 500 + Math.sin(f / 10) * 4, opacity: ease(f, 0, 12) }} width="140" height="140" viewBox="0 0 280 280" fill="none" stroke={C.mist} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><rect x="30" y="50" width="220" height="200" rx="28" fill={`${C.mist}1F`} /><path d="M30 110 H250 M85 20 V70 M195 20 V70" /></svg>
    <div style={{ position: "absolute", left: x0, top: y - 10, width: (x1 - x0) * ease(f, 4, 19), height: 20, borderRadius: 10, background: C.line }} />
    <div style={{ position: "absolute", left: x0, top: y - 10, width: (x1 - x0) * m, height: 20, borderRadius: 10, background: col }} />
    <div style={{ position: "absolute", left: x0 + (x1 - x0) * m - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: C.text, boxShadow: `0 0 30px ${col}` }} />
    <Ring cx={1660} cy={y} r={110} color={C.line} sw={10} draw={10} />
    <Ring cx={1660} cy={y} r={110} color={C.alarm} sw={10} draw={1} progress={m} />
    <svg style={{ position: "absolute", left: 1600, top: y - 100 }} width="140" height="180" viewBox="0 0 140 180" fill="none" stroke={C.alarm} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"><path d="M30 170 V20 L120 50 L30 90" fill={`${C.alarm}33`} /></svg>
    <Label text="Last moment" x={1480} y={780} w={360} align="center" size={34} color={C.alarm} delay={20} />
  </>);
};

const Building: React.FC<{ kind: number; color: string; size: number; lit: number }> = ({ kind, color, size, lit }) => (
  <svg width={size} height={size} viewBox="0 0 400 400" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
    {kind === 0 && <><path d="M20 140 L200 40 L380 140 Z" fill={`${color}1F`} /><path d="M50 170 H350 M80 200 V340 M170 200 V340 M230 200 V340 M320 200 V340 M30 360 H370" /></>}
    {kind === 1 && <><rect x="120" y="30" width="160" height="330" rx="12" fill={`${color}1F`} /><path d="M120 360 H280 M30 360 H370 M160 30 V0 M240 30 V0" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x="160" y={70 + i * 56} width="80" height="30" rx="6" fill={i / 5 < lit ? color : "none"} />)}</>}
    {kind === 2 && <><rect x="30" y="170" width="340" height="190" rx="12" fill={`${color}1F`} /><path d="M30 170 H370" />{[0, 1, 2, 3].map((i) => <rect key={i} x={60 + i * 80} y="220" width="50" height="50" rx="8" fill={i / 4 < lit ? color : "none"} />)}<path d="M170 360 V310 H230 V360" /></>}
  </svg>
);

/** Block 56: three building types rise in a row. */
const Skyline: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const bs = [{ k: 0, c: C.amber, x: 160 }, { k: 1, c: C.signal, x: 760 }, { k: 2, c: C.mist, x: 1360 }];
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="Different types of universities." size={96} x={80} y={150} w={1760} hl={["types"]} hlColor={C.signal} />
    {bs.map((b, i) => { const t = ease(f, 6 + i * 4, 24 + i * 4); return <div key={i} style={{ position: "absolute", left: b.x, top: 380 + (1 - t) * 300, opacity: t }}><Building kind={b.k} color={b.c} size={400} lit={ease(f, 30 + i * 8, 60 + i * 8)} /></div>; })}
    <div style={{ position: "absolute", left: 80, top: 790, width: 1760 * ease(f, 0, 16), height: 8, borderRadius: 4, background: C.line }} />
  </>);
};

/** Block 57: technical university vs applied sciences cards. */
const TwoColumnTypes: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const glowL = f < 34 ? 1 : 0.4;
  return (<>
    <Background accent={C.signal} glowX="35%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="A technical university." size={104} x={80} y={150} w={1760} hl={["technical"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 100 - (1 - ease(f, 0, 16)) * 700, top: 360, width: 760, height: 500, borderRadius: 36, background: C.panel, border: `8px solid ${C.signal}`, boxShadow: `0 0 ${60 * glowL}px ${C.signal}55` }}>
      <svg style={{ position: "absolute", left: 250, top: 40, transform: `rotate(${f}deg)` }} width="260" height="260" viewBox="0 0 280 280" fill="none" stroke={C.signal} strokeWidth="14" strokeLinecap="round"><circle cx="140" cy="140" r="50" />{Array.from({ length: 8 }, (_, i) => <line key={i} x1="140" y1="30" x2="140" y2="65" transform={`rotate(${i * 45} 140 140)`} />)}</svg>
      <div style={{ position: "absolute", left: 0, top: 340, width: 760, textAlign: "center", font: `700 50px/1.1 ${FONT_HEAD}`, color: C.text }}>TECHNICAL<br />UNIVERSITY</div>
    </div>
    <div style={{ position: "absolute", left: 890, top: 560, width: 140, textAlign: "center", font: `700 40px ${FONT_HEAD}`, color: C.mist, opacity: ease(f, 24, 34) }}>AND</div>
    <div style={{ position: "absolute", left: 1060 + (1 - ease(f, 26, 42, 0, 1, EASE.snap)) * 700, top: 360, width: 760, height: 500, borderRadius: 36, background: C.panel, border: `8px solid ${C.amber}`, opacity: ease(f, 26, 36) }}>
      <svg style={{ position: "absolute", left: 250, top: 50 + Math.sin(f / 8) * 6 }} width="260" height="260" viewBox="0 0 280 280" fill="none" stroke={C.amber} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><rect x="30" y="100" width="220" height="140" rx="24" fill={`${C.amber}1F`} /><path d="M100 100 V70 H180 V100 M30 160 H250" /></svg>
      <div style={{ position: "absolute", left: 0, top: 330, width: 760, textAlign: "center", font: `700 44px/1.1 ${FONT_HEAD}`, color: C.text }}>UNIVERSITY OF<br />APPLIED SCIENCES</div>
    </div>
  </>);
};

/** Block 58: climb the ladder to the top rung. */
const LevelLadder: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const climb = ease(f, 20, 62, 0, 1, EASE.inOut);
  const rungs = [{ y: 800, t: "OTHER", c: C.mist }, { y: 640, t: "APPLIED SCIENCES", c: C.amber }, { y: 480, t: "TECHNICAL", c: C.signal }];
  const top = climb > 0.95;
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="Technical university: top level." size={92} x={80} y={150} w={1760} hl={["top", "level"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 600, top: 400 + (1 - ease(f, 0, 12)) * 400, width: 20, height: 500 * ease(f, 0, 12), background: C.line, borderRadius: 10 }} />
    <div style={{ position: "absolute", left: 1220, top: 400 + (1 - ease(f, 0, 12)) * 400, width: 20, height: 500 * ease(f, 0, 12), background: C.line, borderRadius: 10 }} />
    {rungs.map((r, i) => { const t = ease(f, 6 + i * 4, 18 + i * 4); const hl = i === 2 && top; return (<React.Fragment key={i}>
      <div style={{ position: "absolute", left: 600, top: r.y, width: 640 * t, height: 24, borderRadius: 12, background: hl ? C.signal : C.line, boxShadow: hl ? `0 0 40px ${C.signal}` : "none" }} />
      <div style={{ position: "absolute", left: 1290, top: r.y - 20, font: `700 40px ${FONT_HEAD}`, color: hl ? C.signal : r.c, opacity: t, letterSpacing: "0.08em" }}>{r.t}</div>
    </React.Fragment>); })}
    <div style={{ position: "absolute", left: 890, top: 800 - 320 * climb - 40, width: 80, height: 80, borderRadius: 40, background: C.text }} />
    <svg style={{ position: "absolute", left: 130, top: 430, opacity: ease(f, 40, 54) }} width="420" height="140" fill="none" stroke={C.amber} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"><path d="M40 100 H300 M250 50 L310 100 L250 150" transform="scale(0.8)" /></svg>
    <Label text="This level" x={120} y={590} size={36} color={C.amber} delay={40} />
    <svg style={{ position: "absolute", left: 1010, top: 330 + Math.sin(f / 6) * 4, opacity: top ? 1 : 0, transform: `scale(${top ? 1 + 0.12 * Math.sin(f / 4) : 0})` }} width="120" height="120" viewBox="0 0 120 120"><path d="M60 8 L75 44 L114 46 L84 70 L94 108 L60 87 L26 108 L36 70 L6 46 L45 44 Z" fill={C.amber} /></svg>
  </>);
};

/** Block 59: microscope in a spotlight, research bars filling. */
const MicroSpot: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  return (<>
    <Background accent={C.signal} glowX="35%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="Top level means real research." size={92} x={80} y={150} w={1760} hl={["real", "research"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 120, top: 260, width: 800, height: 700, background: `linear-gradient(110deg, ${C.signal}33, transparent 70%)`, clipPath: "polygon(0 0, 100% 40%, 100% 100%, 0 70%)", opacity: ease(f, 0, 16) }} />
    <svg style={{ position: "absolute", left: 320, top: 380 + Math.sin(f / 10) * 6, opacity: ease(f, 6, 20) }} width="520" height="520" viewBox="0 0 280 280" fill="none" stroke={C.signal} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round">
      <path d="M100 30 L150 60 L120 110 L70 80 Z" fill={`${C.signal}1F`} /><path d="M130 85 Q210 90 210 170 Q210 230 140 235" /><path d="M60 250 H220 M95 250 V230 H175 V250" />
      <circle cx="104" cy="52" r="6" fill={f % 40 < 6 ? C.text : C.signal} />
    </svg>
    {Array.from({ length: 8 }, (_, i) => { const t = ((f / 50 + i / 8) % 1); return <div key={i} style={{ position: "absolute", left: 360 + ((i * 83) % 400), top: 760 - t * 340, width: 10, height: 10, borderRadius: 5, background: C.amber, opacity: 1 - t }} />; })}
    <div style={{ position: "absolute", left: 1120, top: 380, width: 700, height: 460, borderRadius: 32, background: C.panel, border: `6px solid ${C.line}`, opacity: ease(f, 10, 22) }}>
      <div style={{ position: "absolute", left: 40, top: 30, font: `700 40px ${FONT_HEAD}`, color: C.amber, letterSpacing: "0.12em" }}>RESEARCH</div>
      {[0.8, 0.55, 0.95].map((h, i) => <div key={i} style={{ position: "absolute", left: 70 + i * 200, bottom: 40, width: 140, height: 300 * h * ease(f, 16 + i * 6, 46 + i * 6), borderRadius: "14px 14px 0 0", background: i === 2 ? C.signal : C.amber }} />)}
    </div>
  </>);
};

/** Block 60: five rising ranking bars, #1 badge, researchers icon. */
const RankBars: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const hs = [140, 220, 300, 400, 520];
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="High ranking. Future researchers." size={92} x={80} y={150} w={1760} hl={["High", "ranking"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 120, top: 460 + Math.sin(f / 9) * 8, opacity: ease(f, 8, 22) }}><BookFlask size={260} /></div>
    <Label text="Researchers" x={90} y={760} w={320} align="center" size={34} color={C.amber} delay={14} />
    {hs.map((h, i) => <div key={i} style={{ position: "absolute", left: 620 + i * 170, bottom: 130, width: 130, height: h * ease(f, 4 + i * 4, 22 + i * 4), borderRadius: "16px 16px 0 0", background: i === 4 ? C.signal : C.line }} />)}
    <svg style={{ position: "absolute", left: 700, top: 400 + Math.sin(f / 7) * -8 }} width="420" height="200" fill="none" stroke={C.signal} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, 30, 44)}><path d="M20 160 L330 40 M250 30 L336 40 L310 124" /></svg>
    <div style={{ position: "absolute", left: 1330, top: 270 + (1 - ease(f, 24, 36, 0, 1, EASE.snap)) * -80, width: 130, height: 90, borderRadius: 20, background: C.amber, color: C.ink, textAlign: "center", font: `700 60px/90px ${FONT_HEAD}`, transform: `scale(${1 + 0.04 * Math.sin(f / 4)}) rotate(-6deg)`, opacity: ease(f, 24, 32) }}>#1</div>
    <Label text="High ranking" x={1480} y={820} w={360} align="center" size={32} color={C.signal} delay={20} />
  </>);
};


// ---------- Blocks 61-70 ----------
/** Block 61: the applied-sciences rung lights, spotlight moves PRIVATE -> PUBLIC. */
const RungTags: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const sp = ease(f, 30, 50, 0, 1, EASE.inOut);
  const rungs = [{ y: 760, c: C.line }, { y: 600, c: C.amber }, { y: 440, c: C.line }];
  return (<>
    <Background accent={C.amber} glowX="35%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="Applied sciences: this level." size={100} x={80} y={150} w={1760} hl={["Applied", "sciences"]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 220, top: 400 + (1 - ease(f, 0, 10)) * 300, width: 20, height: 440 * ease(f, 0, 10), background: C.line, borderRadius: 10 }} />
    <div style={{ position: "absolute", left: 620, top: 400 + (1 - ease(f, 0, 10)) * 300, width: 20, height: 440 * ease(f, 0, 10), background: C.line, borderRadius: 10 }} />
    {rungs.map((r, i) => { const t = ease(f, 4 + i * 3, 16 + i * 3); return <div key={i} style={{ position: "absolute", left: 220, top: r.y, width: 420 * t, height: 24, borderRadius: 12, background: r.c, boxShadow: i === 1 ? `0 0 ${30 + 10 * Math.sin(f / 5)}px ${C.amber}` : "none" }} />; })}
    <Label text="Applied sciences" x={680} y={582} size={34} color={C.amber} delay={14} />
    <div style={{ position: "absolute", left: 1120 + (1 - ease(f, 8, 24)) * 500, top: 410, width: 620, height: 130, borderRadius: 65, border: `6px dashed ${C.mist}`, opacity: (1 - 0.6 * sp) * ease(f, 8, 20), font: `700 56px/118px ${FONT_HEAD}`, textAlign: "center", color: C.mist, letterSpacing: "0.1em" }}>PRIVATE</div>
    <div style={{ position: "absolute", left: 1120 + (1 - ease(f, 12, 28)) * 500, top: 600, width: 620, height: 130, borderRadius: 65, border: `6px solid ${C.signal}`, boxShadow: `0 0 ${50 * sp}px ${C.signal}`, opacity: ease(f, 12, 24), font: `700 56px/118px ${FONT_HEAD}`, textAlign: "center", color: C.signal, letterSpacing: "0.1em", transform: `scale(${1 + 0.04 * sp * Math.sin(f / 4)})` }}>PUBLIC</div>
    <div style={{ position: "absolute", left: 1090, top: 380 + 190 * sp, width: 680, height: 190, borderRadius: 95, border: `4px solid ${C.amber}55`, opacity: ease(f, 24, 32) }} />
  </>);
};

/** Block 62: diploma scroll unrolls, PUBLIC seal drops. */
const DegreeScroll: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const w = 1000 * ease(f, 4, 18);
  const seal = ease(f, 18, 28, 2, 1, EASE.snap);
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="The public applied sciences degree." size={86} x={80} y={150} w={1760} hl={["public"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 460, top: 400, width: w, height: 440, borderRadius: 12, background: C.panel, border: `6px solid ${C.amber}`, overflow: "hidden" }}>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 80, top: 80 + i * 70, width: (700 - i * 90) * ease(f, 14 + i * 5, 28 + i * 5), height: 18, borderRadius: 9, background: C.line }} />)}
    </div>
    <div style={{ position: "absolute", left: 440, top: 380, width: 40, height: 480, borderRadius: 20, background: C.amber }} />
    <div style={{ position: "absolute", left: 460 + w - 20, top: 380, width: 40, height: 480, borderRadius: 20, background: C.amber }} />
    <div style={{ position: "absolute", left: 1010, top: 580, width: 230, height: 230, borderRadius: 115, background: C.signal, color: C.ink, textAlign: "center", font: `700 40px/230px ${FONT_HEAD}`, letterSpacing: "0.1em", transform: `scale(${seal}) rotate(${-8 + Math.sin(f / 9) * 3}deg)`, opacity: ease(f, 18, 24), boxShadow: `0 0 40px ${C.signal}88` }}>PUBLIC</div>
    <div style={{ position: "absolute", left: 700, top: 800, font: `700 34px ${FONT_HEAD}`, letterSpacing: "0.16em", color: C.amber, opacity: ease(f, 20, 30) }}>APPLIED SCIENCES</div>
  </>);
};

const Gear: React.FC<{ size: number; color: string; rot: number }> = ({ size, color, rot }) => (
  <svg width={size} height={size} viewBox="0 0 280 280" fill="none" stroke={color} strokeWidth="14" strokeLinecap="round" style={{ transform: `rotate(${rot}deg)` }}><circle cx="140" cy="140" r="52" fill={`${color}1F`} />{Array.from({ length: 8 }, (_, i) => <line key={i} x1="140" y1="30" x2="140" y2="68" transform={`rotate(${i * 45} 140 140)`} />)}<circle cx="140" cy="140" r="18" /></svg>
);

/** Block 63: toolbox opens, tools fly out. */
const ToolboxOpen: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const lid = ease(f, 8, 22, 0, -32, EASE.snap);
  const up = (d: number) => ease(f, d, d + 18, 0, 1);
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="They teach you the job." size={104} x={80} y={150} w={1760} hl={["job"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 680, top: 640 + (1 - ease(f, 0, 14)) * 400, width: 560, height: 260, borderRadius: 24, background: C.panel, border: `8px solid ${C.signal}` }}>
      <div style={{ position: "absolute", left: 220, top: -50, width: 120, height: 60, borderRadius: "30px 30px 0 0", border: `8px solid ${C.signal}`, borderBottom: "none" }} />
      <div style={{ position: "absolute", left: 20, top: -70, width: 520, height: 70, borderRadius: 20, background: C.panel, border: `8px solid ${C.signal}`, transformOrigin: "0 100%", transform: `rotate(${lid}deg)` }} />
      <div style={{ position: "absolute", left: 0, top: 100, width: 560, height: 8, background: C.line }} />
    </div>
    <div style={{ position: "absolute", left: 360 + (1 - up(16)) * 300, top: 560 - up(16) * 230 + Math.sin(f / 9) * 8, opacity: up(16) }}>
      <svg width="240" height="240" viewBox="0 0 280 280" fill="none" stroke={C.amber} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><path d="M200 50 A50 50 0 0 0 150 100 L50 200 Q40 230 70 235 Q95 240 105 220 L200 130 A50 50 0 0 0 250 80 L215 100 L190 75 Z" fill={`${C.amber}1F`} /></svg>
    </div>
    <div style={{ position: "absolute", left: 840, top: 440 - up(22) * 130 + Math.sin(f / 9 + 1) * 8, opacity: up(22) }}>
      <svg width="240" height="200" viewBox="0 0 280 240" fill="none" stroke={C.text} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round"><rect x="40" y="20" width="200" height="140" rx="16" fill={`${C.text}14`} /><path d="M10 200 H270" /><path d="M95 80 L125 100 L95 120 M150 120 H190" /></svg>
    </div>
    <div style={{ position: "absolute", left: 1320 - (1 - up(28)) * 300, top: 560 - up(28) * 230 + Math.sin(f / 9 + 2) * 8, opacity: up(28) }}><Gear size={240} color={C.signal} rot={f * 2} /></div>
  </>);
};

/** Block 64: skill chips flow into a briefcase. */
const SkillsBriefcase: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const chips = ["PRACTICE", "TOOLS", "TEAMWORK"];
  const lid = ease(f, 34, 48, 0, -40);
  return (<>
    <Background accent={C.signal} glowX="70%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="Skills in. Job out." size={110} x={80} y={150} w={1760} hl={["Job", "out"]} hlColor={C.signal} />
    {chips.map((c, i) => { const t = ease(f, 4 + i * 4, 20 + i * 4), go = ease(f, 26 + i * 6, 46 + i * 6, 0, 1, EASE.in); return <div key={i} style={{ position: "absolute", left: 100 + t * 0 + go * 700 - (1 - t) * 400, top: 400 + i * 130 - go * (i - 1) * 40, width: 400, height: 100, borderRadius: 50, border: `6px solid ${C.amber}`, background: C.panel, font: `700 38px/88px ${FONT_HEAD}`, textAlign: "center", color: C.amber, letterSpacing: "0.08em", opacity: Math.min(t, 1 - Math.max(0, go - 0.8) * 5) }}>{c}</div>; })}
    <svg style={{ position: "absolute", left: 540, top: 470 }} width="400" height="120" fill="none" stroke={C.mist} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, 20, 30)}><path d="M20 60 H340 M300 20 L350 60 L300 100" strokeDasharray="14 18" /></svg>
    <div style={{ position: "absolute", left: 1100, top: 420 }}>
      <div style={{ position: "absolute", left: 130, top: -60, width: 140, height: 80, borderRadius: "30px 30px 0 0", border: `10px solid ${C.signal}`, borderBottom: "none" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 400, height: 80, borderRadius: "24px 24px 0 0", background: C.panel, border: `10px solid ${C.signal}`, transformOrigin: "0 100%", transform: `rotate(${lid}deg)` }} />
      <div style={{ position: "absolute", left: 0, top: 80, width: 400, height: 240, borderRadius: "0 0 24px 24px", background: C.panel, border: `10px solid ${C.signal}` }}>
        <div style={{ position: "absolute", left: 140, top: 50 }}><CheckMark size={120} p={ease(f, 52, 66)} /></div>
      </div>
    </div>
    <div style={{ position: "absolute", left: 1420, top: 700, opacity: ease(f, 40, 52) * (1 - ease(f, 66, 82) * 0.5) }}>
      <svg width="200" height="200" viewBox="0 0 280 280" fill="none" stroke={C.mist} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"><path d="M110 30 H170 M125 30 V110 L50 230 Q40 250 65 250 H215 Q240 250 230 230 L155 110 V30" /></svg>
      <div style={{ position: "absolute", left: 40, top: 40 }}><CrossMark size={120} p={ease(f, 54, 70)} /></div>
    </div>
  </>);
};

/** Block 65: ghosted flask crossed out. */
const GhostFlask: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  return (<>
    <Background accent={C.amber} glowX="30%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="Don't want research?" size={110} x={80} y={150} w={1760} hl={["research"]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 220, top: 360, opacity: ease(f, 0, 14) * (1 - ease(f, 40, 80) * 0.4), transform: `scale(${ease(f, 0, 14, 0.6, 1)})` }}>
      <svg width="520" height="520" viewBox="0 0 280 280" fill="none" stroke={C.mist} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22 16"><path d="M110 30 H170 M125 30 V110 L50 230 Q40 250 65 250 H215 Q240 250 230 230 L155 110 V30" /></svg>
      <div style={{ position: "absolute", left: 130, top: 130 }}><CrossMark size={260} p={ease(f, 28, 48)} /></div>
    </div>
    <div style={{ position: "absolute", left: 960, top: 460, width: 860, font: `700 76px/1.15 ${FONT_HEAD}`, color: C.amber, opacity: ease(f, 14, 24) }}>
      {"Don't want to go there?".split(" ").map((w, i) => <span key={i} style={{ display: "inline-block", marginRight: 20, opacity: ease(f, 14 + i * 4, 26 + i * 4), transform: `translateY(${(1 - ease(f, 14 + i * 4, 26 + i * 4)) * 30}px)` }}>{w}</span>)}
    </div>
    <div style={{ position: "absolute", left: 960, top: 740 }}><CheckMark size={130} p={ease(f, 50, 66)} /></div>
  </>);
};

/** Block 66: TECHNICAL dimmed, arrow to APPLIED SCIENCES. */
const CardSwap: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const strike = ease(f, 24, 40);
  return (<>
    <Background accent={C.signal} glowX="70%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="No problem. Skip the technical one." size={88} x={80} y={150} w={1760} hl={["No", "problem"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 100 - (1 - ease(f, 0, 14)) * 600, top: 420, width: 620, height: 380, borderRadius: 32, background: C.panel, border: `6px solid ${C.mist}`, opacity: 1 - strike * 0.6 }}>
      <div style={{ position: "absolute", left: 0, top: 140, width: 620, textAlign: "center", font: `700 56px ${FONT_HEAD}`, color: C.mist }}>TECHNICAL</div>
      <div style={{ position: "absolute", left: 40, top: 190, width: 540 * strike, height: 12, background: C.alarm, borderRadius: 6, transform: "rotate(-8deg)", transformOrigin: "left" }} />
    </div>
    <svg style={{ position: "absolute", left: 740, top: 470 }} width="440" height="260" fill="none" stroke={C.mist} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"><path d="M20 170 Q220 20 400 150" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(f, 12, 28)} /><path d="M340 110 L404 154 L330 190" opacity={ease(f, 26, 32)} /></svg>
    <div style={{ position: "absolute", left: 1200 + (1 - ease(f, 22, 38)) * 600, top: 420, width: 620, height: 380, borderRadius: 32, background: C.panel, border: `8px solid ${C.signal}`, boxShadow: `0 0 ${40 + 20 * Math.sin(f / 6)}px ${C.signal}66`, opacity: ease(f, 22, 32) }}>
      <div style={{ position: "absolute", left: 0, top: 70, width: 620, textAlign: "center", font: `700 46px/1.1 ${FONT_HEAD}`, color: C.text }}>APPLIED<br />SCIENCES</div>
      <div style={{ position: "absolute", left: 50, top: 250 }}><CheckMark size={90} p={ease(f, 40, 54)} /></div>
      <div style={{ position: "absolute", left: 160, top: 262, font: `700 40px ${FONT_HEAD}`, color: C.signal, letterSpacing: "0.08em", opacity: ease(f, 44, 54) }}>NO PROBLEM</div>
    </div>
  </>);
};

/** Block 67: wallet with a shield; a coin tries to leave and bounces back. */
const WalletShield: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const sc = ease(f, 0, 14, 0.6, 1, EASE.snap);
  const coin = f < 30 ? 0 : Math.abs(Math.sin((f - 30) / 8)) * -140 * (f < 80 ? 1 : 0);
  const sh = ease(f, 14, 30, -300, 0);
  return (<>
    <Background accent={C.signal} glowX="30%" />
    <Kicker text="The map" color={C.amber} />
    <div style={{ position: "absolute", left: 170, top: 330, transform: `scale(${sc})` }}>
      <svg width="560" height="560" viewBox="0 0 280 280" fill="none" stroke={C.mist} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"><rect x="30" y="80" width="220" height="150" rx="26" fill={`${C.mist}1F`} /><path d="M40 80 L90 40 L240 80" /><circle cx="200" cy="155" r="14" fill={C.mist} /></svg>
      <div style={{ position: "absolute", left: 160, top: 60 + coin, width: 70, height: 70, borderRadius: 35, background: C.amber, border: `5px solid ${C.ink}` }} />
      <div style={{ position: "absolute", left: 150 + sh, top: 190, opacity: ease(f, 14, 24) }}><ShieldIcon size={260} /></div>
    </div>
    <Headline text="You don't have" size={104} x={940} y={380} w={900} />
    <Headline text="to spend." size={104} x={940} y={510} w={900} hl={["spend"]} hlColor={C.signal} delay={8} />
    <Label text="Public university" x={940} y={700} size={38} delay={22} />
  </>);
};

/** Block 68: note pinned with a big 1, ghost globe tagged LATER. */
const NoteOne: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters?.[0] ?? { from: 0, to: 1, display: "1" };
  const drop = ease(f, 0, 16, -500, 0, EASE.snap);
  const swing = Math.sin(f / 9) * 4 * (f > 12 ? 1 : 0);
  return (<>
    <Background accent={C.amber} glowX="40%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="First thing to remember." size={104} x={80} y={150} w={1760} hl={["First"]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 300, top: 360 + drop, width: 760, height: 520, borderRadius: 28, background: C.panel, border: `8px solid ${C.amber}`, transform: `rotate(${swing - 2}deg)`, transformOrigin: "50% 0" }}>
      <div style={{ position: "absolute", left: 340, top: -22, width: 44, height: 44, borderRadius: 22, background: C.alarm }} />
      <Counter from={c.from} to={c.to} display={c.display} x={0} y={90} w={760} size={300} color={C.amber} frames={10} delay={14} />
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 120, top: 400 + i * 50, width: 520 - i * 140, height: 16, borderRadius: 8, background: C.line }} />)}
    </div>
    <svg style={{ position: "absolute", left: 1100, top: 560 }} width="260" height="120" fill="none" stroke={C.mist} strokeWidth="8" strokeLinecap="round" opacity={ease(f, 40, 54)}><path d="M10 60 H210 M180 34 L214 60 L180 86" strokeDasharray="12 14" /></svg>
    <div style={{ position: "absolute", left: 1400, top: 480, opacity: ease(f, 44, 58) * 0.7 }}>
      <svg width="300" height="300" viewBox="0 0 300 300" fill="none" stroke={C.mist} strokeWidth="8"><circle cx="150" cy="150" r="120" /><ellipse cx="150" cy="150" rx="50" ry="120" /><path d="M30 150 H270 M50 90 H250 M50 210 H250" /></svg>
      <div style={{ position: "absolute", left: 60, top: 320, font: `700 40px ${FONT_HEAD}`, letterSpacing: "0.2em", color: C.mist }}>LATER</div>
    </div>
  </>);
};

/** Block 69: nine university icons get ticks in a wave; banner. */
const CheckGrid: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="All public universities are good." size={92} x={80} y={150} w={1760} hl={["good"]} hlColor={C.signal} />
    {Array.from({ length: 9 }, (_, i) => {
      const col = i % 3, row = Math.floor(i / 3), t = ease(f, 2 + i * 2, 14 + i * 2, 0, 1, EASE.snap), chk = ease(f, 14 + i * 5, 26 + i * 5);
      return (<div key={i} style={{ position: "absolute", left: 380 + col * 400, top: 330 + row * 200, width: 340, height: 170, borderRadius: 28, background: C.panel, border: `5px solid ${chk > 0.5 ? C.signal : C.line}`, transform: `scale(${t})`, boxShadow: f > 66 ? `0 0 ${24}px ${C.signal}44` : "none" }}>
        <div style={{ position: "absolute", left: 20, top: 20, transform: "scale(0.35)", transformOrigin: "0 0" }}><Building kind={i % 3} color={chk > 0.5 ? C.signal : C.mist} size={400} lit={1} /></div>
        <div style={{ position: "absolute", left: 190, top: 40 }}><CheckMark size={100} p={chk} /></div>
      </div>);
    })}
    <div style={{ position: "absolute", left: 460 + (1 - ease(f, 54, 68)) * 700, top: 940, width: 1000, height: 90, borderRadius: 45, background: C.signal, color: C.ink, textAlign: "center", font: `700 48px/90px ${FONT_HEAD}`, letterSpacing: "0.1em", opacity: ease(f, 54, 62) }}>NO JOB WORRY</div>
  </>);
};

/** Block 70: podium with TOP 3 counter above the first step. */
const PodiumTop3: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters?.[0] ?? { from: 0, to: 3, display: "TOP 3" };
  const steps = [{ x: 560, h: 260, c: C.mist, n: "2" }, { x: 860, h: 380, c: C.signal, n: "1" }, { x: 1160, h: 180, c: C.mist, n: "3" }];
  const bounce = Math.abs(Math.sin(f / 10)) * -20;
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="Pick technical. Top ranked." size={96} x={80} y={150} w={1760} hl={["Top", "ranked"]} hlColor={C.signal} />
    {steps.map((st, i) => { const t = ease(f, 4 + i * 4, 22 + i * 4); return <div key={i} style={{ position: "absolute", left: st.x, bottom: 100, width: 280, height: st.h * t, borderRadius: "18px 18px 0 0", background: i === 1 ? `${C.signal}33` : C.panel, border: `6px solid ${st.c}`, font: `700 110px/${Math.max(1, st.h * t)}px ${FONT_HEAD}`, textAlign: "center", color: st.c, overflow: "hidden", paddingTop: 0 }}>{t > 0.6 ? st.n : ""}</div>; })}
    <div style={{ position: "absolute", left: 900, top: 460 - 0 + bounce, opacity: ease(f, 26, 36) }}><Building kind={1} color={C.signal} size={200} lit={1} /></div>
    <Counter from={c.from} to={c.to} display={c.display} x={560} y={280} w={800} size={120} color={C.signal} frames={14} delay={8} />
    {f > 22 && <div style={{ position: "absolute", left: 960 - 200 - (f - 22) * 4, top: 340 - (f - 22) * 4 + 30, width: 400 + (f - 22) * 8, height: 400 + (f - 22) * 8, borderRadius: "50%", border: `5px solid ${C.signal}`, opacity: Math.max(0, 0.6 - (f - 22) / 40) }} />}
    {Array.from({ length: 10 }, (_, i) => { const t = ((f / 60 + i / 10) % 1); return <div key={i} style={{ position: "absolute", left: 500 + ((i * 131) % 920), top: 300 + t * 200, width: 12, height: 12, borderRadius: 6, background: i % 2 ? C.amber : C.signal, opacity: (1 - t) * ease(f, 24, 34) }} />; })}
  </>);
};


// ---------- Blocks 71-80 ----------
/** 71: four ticked universities, magnifier sweeps and locks onto a question pin. */
const MagnifierPins: React.FC<P> = () => {
  const f = useCurrentFrame();
  const mx = ease(f, 6, 52, 120, 1060, EASE.inOut), lock = ease(f, 52, 64);
  return (<>
    <Background accent={C.amber} glowX="60%" />
    <Kicker text="The map" color={C.amber} />
    <Headline text="Many are good. Research location." size={92} x={80} y={150} w={1760} hl={["Research", "location"]} hlColor={C.amber} />
    {[0, 1, 2, 3].map((i) => { const t = ease(f, 2 + i * 3, 16 + i * 3, 0, 1, EASE.snap); return (
      <div key={i} style={{ position: "absolute", left: 120 + i * 270, top: 470, width: 220, height: 220, borderRadius: 28, background: C.panel, border: `5px solid ${C.signal}`, transform: `scale(${t})` }}>
        <div style={{ position: "absolute", left: 30, top: 20, transform: "scale(0.4)", transformOrigin: "0 0" }}><Building kind={i % 3} color={C.signal} size={400} lit={1} /></div>
        <div style={{ position: "absolute", left: 130, top: 130 }}><CheckMark size={70} p={ease(f, 12 + i * 4, 24 + i * 4)} /></div>
      </div>); })}
    <div style={{ position: "absolute", left: mx, top: 420 + Math.sin(f / 6) * 14 - lock * 10, opacity: ease(f, 4, 14) }}><MagnifierIcon size={300} color={C.amber} /></div>
    <div style={{ position: "absolute", left: 1400, top: 450 + (1 - lock) * -40, opacity: ease(f, 40, 54), transform: `scale(${1 + 0.06 * Math.sin(f / 4) * lock})` }}>
      <PinIcon size={320} color={C.amber} />
      <div style={{ position: "absolute", left: 120, top: 70, font: `700 110px ${FONT_HEAD}`, color: C.amber }}>?</div>
    </div>
  </>);
};

const GERMANY = "M300 40 L420 60 L500 140 L480 230 L540 330 L500 440 L430 540 L440 640 L380 740 L300 760 L220 700 L130 720 L100 620 L150 520 L110 420 L160 330 L140 230 L200 140 Z";
/** 72: Germany outline draws on, five city pins drop with ripples. */
const GermanyPins: React.FC<P> = () => {
  const f = useCurrentFrame();
  const draw = ease(f, 0, 16), z = 1 + f * 0.0004;
  const pins = [[300, 150], [210, 320], [430, 300], [320, 520], [400, 660]];
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="Germany is a big country." size={92} x={80} y={150} w={1000} hl={["big"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 1000, top: 130, width: 640, height: 800, transform: `scale(${z})` }}>
      <svg width="640" height="800" viewBox="0 0 640 800" fill={`${C.line}`} fillOpacity={0.5 * draw} stroke={C.signal} strokeWidth="8" strokeLinejoin="round"><path d={GERMANY} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} /></svg>
      {pins.map(([x, y], i) => { const t = ease(f, 14 + i * 4, 24 + i * 4, 0, 1, EASE.snap), r = ((f - 24 - i * 4) % 40) / 40; return (<React.Fragment key={i}>
        <div style={{ position: "absolute", left: x - 25, top: y - 25 - (1 - t) * 120, opacity: t }}><PinIcon size={50} color={C.amber} /></div>
        {f > 26 + i * 4 && <div style={{ position: "absolute", left: x - 15 - r * 50, top: y + 20 - r * 50, width: 30 + r * 100, height: 30 + r * 100, borderRadius: "50%", border: `3px solid ${C.amber}`, opacity: 1 - r }} />}
      </React.Fragment>); })}
    </div>
    <svg style={{ position: "absolute", left: 100, top: 700 }} width="600" height="60" fill="none" stroke={C.mist} strokeWidth="6" strokeLinecap="round" opacity={ease(f, 6, 18)}><path d="M10 30 H590 M10 14 V46 M300 20 V40 M590 14 V46" /></svg>
    <Label text="Big country" x={100} y={780} size={32} delay={10} />
  </>);
};

/** 73: lone alarm pin far from the cluster, empty briefcases. */
const RemotePin: React.FC<P> = () => {
  const f = useCurrentFrame();
  const drop = ease(f, 6, 22, -300, 0, EASE.snap);
  return (<>
    <Background accent={C.alarm} glowX="25%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="Remote area. No employers." size={98} x={80} y={150} w={1760} hl={["No", "employers"]} hlColor={C.alarm} />
    {Array.from({ length: 14 }, (_, i) => <div key={i} style={{ position: "absolute", left: 1100 + (i % 5) * 70 + (i % 3) * 20, top: 420 + Math.floor(i / 5) * 80 + (i % 2) * 20, width: 16, height: 16, borderRadius: 8, background: C.mist, opacity: ease(f, i, i + 8) * 0.6 }} />)}
    <div style={{ position: "absolute", left: 160, top: 420 + drop }}><PinIcon size={260} color={C.alarm} /></div>
    <div style={{ position: "absolute", left: 110, top: 400, width: 360, height: 360, borderRadius: "50%", border: `5px dashed ${C.mist}`, opacity: ease(f, 20, 30) * (0.5 + 0.4 * Math.sin(f / 5)) }} />
    <Label text="Remote" x={160} y={800} size={38} w={260} align="center" delay={22} />
    {[0, 1, 2].map((i) => { const t = ease(f, 18 + i * 6, 30 + i * 6); return (<div key={i} style={{ position: "absolute", left: 600 + i * 220, top: 480 + Math.sin(f / 9 + i) * 8, opacity: t * (0.45 + 0.3 * Math.abs(Math.sin(f / 7 + i))) }}>
      <svg width="190" height="190" viewBox="0 0 280 280" fill="none" stroke={C.mist} strokeWidth="9" strokeDasharray="18 14" strokeLinecap="round"><rect x="40" y="90" width="200" height="150" rx="26" /><path d="M95 90 V70 A45 45 0 0 1 185 70 V90" /></svg>
      <div style={{ position: "absolute", left: 70, top: 40, font: `700 70px ${FONT_HEAD}`, color: C.mist }}>?</div></div>); })}
    <Label text="Empty" x={600} y={720} size={32} delay={30} />
  </>);
};

/** 74: two bar charts shrinking, down arrow between. */
const FewerBars: React.FC<P> = () => {
  const f = useCurrentFrame();
  const shrink = ease(f, 24, 62, 1, 0.3, EASE.inOut);
  const Chart: React.FC<{ x: number; label: string; c: string; hs: number[] }> = ({ x, label, c, hs }) => (<>
    {hs.map((h, i) => { const g = ease(f, i * 2, 10 + i * 2); const hh = h * g * (1 - (1 - shrink) * (0.5 + i * 0.2)); return <div key={i} style={{ position: "absolute", left: x + i * 100, bottom: 200, width: 70, height: hh, borderRadius: "10px 10px 0 0", background: shrink < 0.6 ? C.alarm : c }} />; })}
    <div style={{ position: "absolute", left: x, top: 905, width: 400, font: `700 38px ${FONT_HEAD}`, letterSpacing: "0.12em", color: C.mist, textTransform: "uppercase" }}>{label}</div>
    <div style={{ position: "absolute", left: x - 16, top: 340, width: 8, height: 450, background: C.line }} />
  </>);
  const a = ease(f, 28, 44), ay = ease(f, 28, 60, 0, 40);
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="Fewer jobs. Fewer interviews." size={96} x={80} y={150} w={1760} hl={["Fewer"]} hlColor={C.alarm} />
    <Chart x={150} label="Jobs" c={C.signal} hs={[380, 300, 420, 340]} />
    <Chart x={1250} label="Interviews" c={C.amber} hs={[340, 420, 300, 380]} />
    <svg style={{ position: "absolute", left: 800, top: 430 + ay, opacity: a }} width="320" height="400" viewBox="0 0 100 130" fill="none" stroke={C.alarm} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"><path d="M50 10 V110 M15 75 L50 115 L85 75" /></svg>
    <div style={{ position: "absolute", inset: 0, background: C.alarm, opacity: 0.08 * ease(f, 24, 70) }} />
  </>);
};

/** 75: circle split into study (book) and work (briefcase). */
const SplitStudyWork: React.FC<P> = () => {
  const f = useCurrentFrame();
  const t = ease(f, 0, 14, 0, 1, EASE.snap), join = ease(f, 24, 40);
  const lx = ease(f, 6, 26, -120, 0, EASE.snap), rx = ease(f, 6, 26, 120, 0, EASE.snap);
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="There are dual programs." size={104} x={80} y={150} w={1760} hl={["dual"]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 560, top: 340, width: 800, height: 580, transform: `scale(${t})` }}>
      <div style={{ position: "absolute", left: 0 + lx, top: 0, width: 400, height: 580, borderRadius: "290px 0 0 290px", border: `8px solid ${C.signal}`, borderRight: "none", background: `${C.signal}14` }}><div style={{ position: "absolute", left: 80, top: 130 }}><BookFlask size={240} color={C.signal} /></div><Label text="Study" x={0} y={440} w={400} align="center" size={42} color={C.signal} delay={26} /></div>
      <div style={{ position: "absolute", left: 400 + rx, top: 0, width: 400, height: 580, borderRadius: "0 290px 290px 0", border: `8px solid ${C.amber}`, borderLeft: "none", background: `${C.amber}14` }}><div style={{ position: "absolute", left: 80, top: 130 }}><BagIcon size={240} color={C.amber} /></div><Label text="Work" x={0} y={440} w={400} align="center" size={42} color={C.amber} delay={28} /></div>
      <div style={{ position: "absolute", left: 394, top: 40, width: 12, height: 500 * join, background: C.amber, boxShadow: `0 0 ${30 * join}px ${C.amber}`, borderRadius: 6 }} />
      <div style={{ position: "absolute", left: 340, top: 260, width: 120, height: 120, borderRadius: 60, background: C.ink, border: `6px solid ${C.amber}`, opacity: join, transform: `rotate(${f * 4}deg)`, textAlign: "center", font: `700 60px/108px ${FONT_HEAD}`, color: C.amber }}>+</div>
    </div>
  </>);
};

/** 76: calendar week with alternating study and work blocks. */
const WeekHalves: React.FC<P> = () => {
  const f = useCurrentFrame();
  const days = ["MON", "TUE", "WED", "THU", "FRI"];
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="Study and work part-time." size={96} x={80} y={150} w={1760} hl={["part-time"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 160, top: 360 + (1 - ease(f, 0, 14)) * 300, opacity: ease(f, 0, 10) }}>
      {days.map((d, i) => { const t = ease(f, 3 + i * 3, 15 + i * 3, 0, 1, EASE.snap), a = ease(f, 18 + i * 8, 30 + i * 8); return (
        <div key={i} style={{ position: "absolute", left: i * 330, top: 0, width: 290, height: 420, borderRadius: 24, background: C.panel, border: `5px solid ${C.line}`, transform: `scale(${t})`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 20, width: 290, textAlign: "center", font: `700 36px ${FONT_HEAD}`, letterSpacing: "0.14em", color: C.mist }}>{d}</div>
          <div style={{ position: "absolute", left: 24, top: 90, width: 242, height: 150 * a, borderRadius: 16, background: i % 2 ? C.amber : C.signal }} />
          <div style={{ position: "absolute", left: 24, top: 250, width: 242, height: 140 * ease(f, 22 + i * 8, 34 + i * 8), borderRadius: 16, background: i % 2 ? C.signal : C.amber }} />
        </div>); })}
    </div>
    <div style={{ position: "absolute", left: 1380, top: 275, padding: "10px 34px", borderRadius: 40, border: `5px solid ${C.signal}`, font: `700 38px ${FONT_HEAD}`, letterSpacing: "0.12em", color: C.signal, opacity: ease(f, 50, 60), transform: `scale(${1 + 0.04 * Math.sin(f / 4)})` }}>PART-TIME</div>
    <div style={{ position: "absolute", left: 1000, top: 830, display: "flex", gap: 30, opacity: ease(f, 40, 52) }}>
      <div style={{ width: 28, height: 28, borderRadius: 8, background: C.signal }} /><span style={{ font: `600 30px ${FONT_BODY}`, color: C.mist }}>Study</span>
      <div style={{ width: 28, height: 28, borderRadius: 8, background: C.amber, marginLeft: 30 }} /><span style={{ font: `600 30px ${FONT_BODY}`, color: C.mist }}>Work</span>
    </div>
  </>);
};

/** 77: contact card, big arrow bounces down to a link bar. */
const ContactCard: React.FC<P> = () => {
  const f = useCurrentFrame();
  const bounce = Math.abs(Math.sin(f / 8)) * 30;
  const tap = ease(f, 52, 62);
  return (<>
    <Background accent={C.signal} glowX="35%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="Reach out. Link below." size={104} x={80} y={150} w={1760} hl={["Link"]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 120 - (1 - ease(f, 0, 14)) * 600, top: 400, width: 760, height: 400, borderRadius: 32, background: C.panel, border: `7px solid ${C.signal}` }}>
      <div style={{ position: "absolute", left: 50, top: 60, transform: `scale(${ease(f, 12, 24, 0.4, 1, EASE.snap)})` }}>
        <svg width="200" height="200" viewBox="0 0 100 100" fill="none" stroke={C.signal} strokeWidth="6" strokeLinejoin="round"><path d="M10 15 H90 V65 H45 L25 85 V65 H10 Z" fill={`${C.signal}1F`} /><path d="M28 32 H72 M28 48 H58" strokeLinecap="round" /></svg>
      </div>
      <Label text="Me and my team" x={290} y={100} size={42} color={C.text} delay={14} w={440} />
      <div style={{ position: "absolute", left: 290, top: 220, width: 380, height: 14, borderRadius: 7, background: C.line }} /><div style={{ position: "absolute", left: 290, top: 260, width: 260, height: 14, borderRadius: 7, background: C.line }} />
    </div>
    <svg style={{ position: "absolute", left: 1090, top: 390 + bounce, opacity: ease(f, 14, 26) }} width="200" height="360" viewBox="0 0 100 180" fill="none" stroke={C.amber} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"><path d="M50 10 V150 M15 110 L50 160 L85 110" /></svg>
    <div style={{ position: "absolute", left: 1000, top: 780, width: 800, height: 120, borderRadius: 60, background: C.panel, border: `6px solid ${C.amber}`, boxShadow: `0 0 ${30 * tap}px ${C.amber}88`, textAlign: "center", font: `700 44px/108px ${FONT_HEAD}`, letterSpacing: "0.12em", color: C.amber, opacity: ease(f, 24, 36), transform: `scale(${1 - 0.04 * Math.sin(Math.min(1, tap) * Math.PI)})` }}>LINK BELOW</div>
  </>);
};

/** 78: public gate opens with light; check draws. */
const GatePublic: React.FC<P> = () => {
  const f = useCurrentFrame();
  const open = ease(f, 14, 34, 0, 1, EASE.snap);
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="Study in Germany: choose public." size={86} x={80} y={150} w={1760} hl={["public"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 640, top: 330 + (1 - ease(f, 0, 12)) * 300, width: 640, height: 600, opacity: ease(f, 0, 8) }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 640, height: 90, borderRadius: 16, background: C.panel, border: `6px solid ${C.signal}`, textAlign: "center", font: `700 46px/78px ${FONT_HEAD}`, letterSpacing: "0.2em", color: C.signal }}>PUBLIC</div>
      <div style={{ position: "absolute", left: 40, top: 90, width: 560, height: 510, borderRadius: "240px 240px 0 0", border: `6px solid ${C.signal}`, borderBottom: "none", background: `radial-gradient(circle at 50% 70%, ${C.signal}${open > 0 ? "55" : "11"}, transparent 70%)`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 140, top: 160 + (1 - ease(f, 28, 44)) * 80, opacity: ease(f, 28, 40) }}><Building kind={0} color={C.signal} size={280} lit={1} /></div>
        <div style={{ position: "absolute", left: 0, top: 0, width: 280 * (1 - open), height: 510, background: C.panel, borderRight: `5px solid ${C.signal}` }} />
        <div style={{ position: "absolute", right: 0, top: 0, width: 280 * (1 - open), height: 510, background: C.panel, borderLeft: `5px solid ${C.signal}` }} />
      </div>
      <div style={{ position: "absolute", left: 690, top: 260 }}><CheckMark size={160} p={ease(f, 44, 60)} /></div>
    </div>
  </>);
};

/** 79: PRIVATE card crossed out and dropped into a bin. */
const PrivateOut: React.FC<P> = () => {
  const f = useCurrentFrame();
  const cross = ease(f, 24, 40), drop = ease(f, 44, 66, 0, 1, EASE.in);
  return (<>
    <Background accent={C.alarm} glowX="40%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="Private? Forget that point." size={100} x={80} y={150} w={1760} hl={["Forget"]} hlColor={C.alarm} />
    <div style={{ position: "absolute", left: 160 - (1 - ease(f, 0, 14)) * 500 + drop * 760, top: 400 + drop * 220, width: 640, height: 360, borderRadius: 30, background: C.panel, border: `6px solid ${C.mist}`, transform: `scale(${1 - drop * 0.6}) rotate(${drop * 14}deg)`, opacity: 1 - drop * 0.3 }}>
      <div style={{ position: "absolute", left: 0, top: 130, width: 640, textAlign: "center", font: `700 70px ${FONT_HEAD}`, letterSpacing: "0.1em", color: C.mist }}>PRIVATE</div>
      <div style={{ position: "absolute", left: 70, top: 140, width: 500 * cross, height: 14, background: C.alarm, borderRadius: 7, transform: "rotate(-10deg)", transformOrigin: "left" }} />
      <div style={{ position: "absolute", left: 220, top: 50, opacity: cross }}><CrossMark size={200} p={cross} /></div>
    </div>
    <div style={{ position: "absolute", left: 1260, top: 560 }}>
      <svg width="380" height="420" viewBox="0 0 100 110" fill="none" stroke={C.alarm} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={ease(f, 20, 32)}>
        <path d="M22 30 L28 100 H72 L78 30 Z" fill={`${C.alarm}1F`} /><path d="M40 45 V85 M50 45 V85 M60 45 V85" />
        <g style={{ transform: `rotate(${(1 - ease(f, 60, 72)) * -35}deg)`, transformOrigin: "20px 24px" }}><path d="M14 24 H86 M40 24 V14 H60 V24" /></g>
      </svg>
    </div>
    <div style={{ position: "absolute", left: 1220, top: 360, padding: "8px 28px", borderRadius: 30, border: `4px solid ${C.alarm}`, font: `700 36px ${FONT_HEAD}`, letterSpacing: "0.14em", color: C.alarm, opacity: ease(f, 40, 52) }}>FORGET IT</div>
  </>);
};

/** 80: three cards rise with ticks, counter above. */
const ThreeCards: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters?.[0] ?? { from: 0, to: 3, display: "3" };
  const cards = [{ t: "APPLIED\nSCIENCES", x: 160 }, { t: "TECHNICAL\nUNIVERSITY", x: 700 }, { t: "DUAL\nPROGRAM", x: 1240 }];
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="Applied. Technical. Dual." size={100} x={80} y={150} w={1760} hl={["Applied.", "Technical.", "Dual."]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 1480, top: 130, display: "flex", alignItems: "baseline", gap: 14 }}>
      <Counter from={c.from} to={c.to} display={c.display} x={0} y={0} w={110} size={110} color={C.amber} frames={20} delay={10} align="left" />
      <Label text="paths" x={130} y={44} size={34} delay={14} />
    </div>
    {cards.map((cd, i) => { const t = ease(f, 4 + i * 5, 22 + i * 5, 0, 1, EASE.snap); return (
      <div key={i} style={{ position: "absolute", left: cd.x, top: 430 + (1 - t) * 400, width: 520, height: 380, borderRadius: 32, background: C.panel, border: `7px solid ${C.signal}`, boxShadow: `0 0 ${20 + 14 * Math.sin(f / 7 + i)}px ${C.signal}44` }}>
        <div style={{ position: "absolute", left: 0, top: 80, width: 520, textAlign: "center", font: `700 50px/1.15 ${FONT_HEAD}`, color: C.text, whiteSpace: "pre-line" }}>{cd.t}</div>
        <div style={{ position: "absolute", left: 210, top: 250 }}><CheckMark size={100} p={ease(f, 26 + i * 8, 40 + i * 8)} /></div>
      </div>); })}
    <div style={{ position: "absolute", left: 160, top: 860, width: 1600 * ease(f, 54, 72), height: 10, borderRadius: 5, background: C.signal }} />
  </>);
};


// ---------- Blocks 81-90 ----------
const Bubble: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"><path d="M10 15 H90 V65 H45 L25 85 V65 H10 Z" fill={`${color}1F`} /><path d="M28 32 H72 M28 48 H58" /></svg>
);
const Tag: React.FC<{ x: number; y: number; w: number; h: number; c: string; t: string; size?: number; rot?: number; sc?: number; op?: number }> = ({ x, y, w, h, c, t, size = 44, rot = 0, sc = 1, op = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 24, background: C.panel, border: `6px solid ${c}`, textAlign: "center", font: `700 ${size}px/${h - 12}px ${FONT_HEAD}`, letterSpacing: "0.08em", color: c, transform: `rotate(${rot}deg) scale(${sc})`, opacity: op, boxShadow: `0 0 24px ${c}44` }}>{t}</div>
);

/** 81 */
const DescriptionBox: React.FC<P> = () => {
  const f = useCurrentFrame();
  return (<>
    <Background accent={C.signal} glowX="35%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="Details in the description." size={96} x={80} y={150} w={1760} hl={["description"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 120, top: 400 + (1 - ease(f, 0, 14)) * 500, width: 880, height: 500, borderRadius: 28, background: C.panel, border: `6px solid ${C.signal}`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 880, height: 60, background: C.line }}>{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 24 + i * 34, top: 20, width: 20, height: 20, borderRadius: 10, background: [C.alarm, C.amber, C.signal][i] }} />)}</div>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 50, top: 100 + i * 60, width: (700 - i * 120) * ease(f, 10 + i * 4, 24 + i * 4), height: 18, borderRadius: 9, background: C.line }} />)}
      <div style={{ position: "absolute", left: 50, top: 370, width: 780, height: 80, borderRadius: 16, background: `${C.amber}22`, border: `4px solid ${C.amber}`, boxShadow: f > 30 ? `0 0 ${20 + 10 * Math.sin(f / 5)}px ${C.amber}77` : "none", opacity: ease(f, 24, 34) }}>
        <span style={{ position: "absolute", left: 24, top: 18, font: `700 34px ${FONT_HEAD}`, letterSpacing: "0.12em", color: C.amber }}>LINK  ▸  study-in-germany</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 1150, top: 420 }}>
      {[0, 1, 2].map((i) => { const t = ease(f, 14 + i * 3, 26 + i * 3, 0, 1, EASE.snap); return <div key={i} style={{ position: "absolute", left: i * 170, top: Math.sin(f / 8 + i) * 8, width: 140, height: 140, borderRadius: 70, border: `6px solid ${C.mist}`, background: C.panel, transform: `scale(${t})`, textAlign: "center", font: `700 56px/128px ${FONT_HEAD}`, color: C.mist }}>{["A", "B", "C"][i]}</div>; })}
      <div style={{ position: "absolute", left: 40, top: 220, opacity: ease(f, 34, 46), transform: `scale(${ease(f, 34, 46, 0.6, 1, EASE.snap)})` }}><Bubble size={220} color={C.signal} /></div>
      <Label text="Talk to my team" x={300} y={300} size={40} color={C.text} delay={40} w={400} />
    </div>
  </>);
};

/** 82 */
const ResumeSend: React.FC<P> = () => {
  const f = useCurrentFrame();
  const fly = ease(f, 20, 50, 0, 1, EASE.inOut);
  const stamp = ease(f, 50, 60, 2, 1, EASE.snap);
  return (<>
    <Background accent={C.amber} glowX="70%" />
    <Kicker text="Choose smart" color={C.amber} />
    <Headline text="Send resume. Not a consultant." size={96} x={80} y={150} w={1760} hl={["Not", "a", "consultant."]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 140 + fly * 560 - (1 - ease(f, 0, 14)) * 400, top: 420 - Math.sin(fly * Math.PI) * 60, transform: `rotate(${fly * 8}deg) scale(${1 - fly * 0.35})`, opacity: 1 - ease(f, 46, 54) }}>
      <Sheet x={0} y={0} w={340} h={440} color={C.signal} rows={6} />
    </div>
    <svg style={{ position: "absolute", left: 520, top: 480 }} width="520" height="200" fill="none" stroke={C.mist} strokeWidth="8" strokeLinecap="round"><path d="M10 150 Q260 -20 510 120" strokeDasharray="14 16" pathLength={1} strokeDashoffset={1 - ease(f, 16, 40)} /></svg>
    <div style={{ position: "absolute", left: 880 + fly * 60, top: 440 - Math.sin(fly * Math.PI) * 120, opacity: ease(f, 14, 24) }}><PlaneIcon size={180} /></div>
    <div style={{ position: "absolute", left: 1140, top: 360, width: 600, height: 520, borderRadius: 40, border: `8px solid ${C.amber}`, background: C.panel, transform: `scale(${stamp}) rotate(${-6 + (stamp - 1) * 10}deg)`, opacity: ease(f, 50, 56), textAlign: "center" }}>
      <div style={{ position: "absolute", left: 0, top: 100, width: 600, font: `700 56px/1.2 ${FONT_HEAD}`, color: C.amber, letterSpacing: "0.06em" }}>NOT AN<br />ADMISSION<br />CONSULTANT</div>
      <div style={{ position: "absolute", left: 220, top: 380, font: `700 36px ${FONT_HEAD}`, color: C.signal, letterSpacing: "0.1em" }}>NO WASTE</div>
    </div>
  </>);
};

/** 83 */
const VaultUp: React.FC<P> = () => {
  const f = useCurrentFrame();
  const sc = ease(f, 0, 14, 0.6, 1, EASE.snap), up = ease(f, 14, 50);
  return (<>
    <Background accent={C.alarm} glowX="40%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Blocked account: requirement increased." size={84} x={80} y={150} w={1760} hl={["increased."]} hlColor={C.alarm} />
    <div style={{ position: "absolute", left: 220, top: 340, transform: `scale(${sc})`, opacity: ease(f, 0, 8) }}>
      <svg width="520" height="520" viewBox="0 0 200 200" fill="none" stroke={C.signal} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round"><rect x="15" y="20" width="170" height="160" rx="18" fill={`${C.signal}14`} /><circle cx="100" cy="100" r="46" /><circle cx="100" cy="100" r="8" fill={C.signal} /><g style={{ transform: `rotate(${f * 3}deg)`, transformOrigin: "100px 100px" }}>{[0, 90, 180, 270].map((a) => <path key={a} d="M100 60 V45" transform={`rotate(${a} 100 100)`} />)}</g><path d="M30 180 V195 M170 180 V195" /></svg>
    </div>
    <svg style={{ position: "absolute", left: 860, top: 380 }} width="240" height="500" viewBox="0 0 100 200" fill="none" stroke={C.alarm} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"><path d="M50 190 V30 M15 70 L50 20 L85 70" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - up} /></svg>
    <Label text="Blocked account" x={1150} y={440} size={50} color={C.amber} delay={16} />
    <Tag x={1150} y={560} w={420} h={110} c={C.alarm} t="INCREASED" sc={ease(f, 42, 52, 2, 1, EASE.snap)} op={ease(f, 42, 48)} rot={-4} />
  </>);
};

/** 84 */
const TwoCounters: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters ?? [];
  const A = c[0] ?? { from: 0, to: 12000, display: "12,000" }, B = c[1] ?? { from: 0, to: 992, display: "992" };
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Show 12,000 euros. 992 monthly." size={90} x={80} y={150} w={1760} hl={["12,000", "992"]} hlColor={C.amber} />
    <Label text="Show" x={80} y={400} w={800} align="center" size={40} delay={4} />
    <Counter from={A.from} to={A.to} display={A.display} x={80} y={470} w={800} size={200} color={C.amber} frames={36} />
    <Label text="Euro" x={80} y={730} w={800} align="center" size={36} color={C.amber} delay={30} />
    <div style={{ position: "absolute", left: 958, top: 400, width: 4, height: 400 * ease(f, 4, 24), background: C.line }} />
    <Label text="Per month" x={1040} y={400} w={800} align="center" size={40} delay={8} />
    <Counter from={B.from} to={B.to} display={B.display} x={1040} y={470} w={800} size={200} color={C.signal} frames={36} />
    <Label text="Euro" x={1040} y={730} w={800} align="center" size={36} color={C.signal} delay={30} />
  </>);
};

/** 85 */
const CoinDrop: React.FC<P> = () => {
  const f = useCurrentFrame();
  const y = ease(f, 8, 28, -260, 100, EASE.in), land = ease(f, 28, 40);
  return (<>
    <Background accent={C.amber} glowX="35%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Deposit once. Why ask?" size={104} x={80} y={150} w={1760} hl={["once."]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 160 - (1 - ease(f, 0, 12)) * 500, top: 480, width: 520, height: 380, borderRadius: 32, background: C.panel, border: `7px solid ${C.signal}` }}>
      <div style={{ position: "absolute", left: 160, top: 40, width: 200, height: 26, borderRadius: 13, background: C.ink, border: `4px solid ${C.signal}` }} />
      <div style={{ position: "absolute", left: 160, top: 160, width: 200, font: `700 48px ${FONT_HEAD}`, textAlign: "center", color: C.signal, letterSpacing: "0.2em" }}>ONCE</div>
    </div>
    <div style={{ position: "absolute", left: 360, top: 340 + y, width: 100, height: 100, borderRadius: 50, background: C.amber, border: `6px solid ${C.ink}`, font: `700 56px/88px ${FONT_HEAD}`, textAlign: "center", color: C.ink, opacity: 1 - ease(f, 34, 42) }}>€</div>
    {land > 0 && land < 1 && <div style={{ position: "absolute", left: 410 - land * 200, top: 460 - land * 60, width: land * 400, height: land * 120, borderRadius: "50%", border: `4px solid ${C.amber}`, opacity: 1 - land }} />}
    <div style={{ position: "absolute", left: 1000, top: 420, font: `700 420px ${FONT_HEAD}`, color: C.amber, opacity: ease(f, 30, 44), transform: `scale(${ease(f, 30, 44, 0.5, 1, EASE.snap)}) rotate(${Math.sin(f / 5) * 4}deg)` }}>?</div>
    <Label text="Why ask?" x={1400} y={620} size={48} color={C.text} delay={44} />
  </>);
};

/** 86 */
const ExpenseTicks: React.FC<P> = () => {
  const f = useCurrentFrame();
  const rows = ["RENT", "FOOD", "TRANSPORT"];
  const un = ease(f, 0, 14);
  return (<>
    <Background accent={C.signal} glowX="60%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Germany wants spenders." size={104} x={80} y={150} w={1760} hl={["spenders."]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 160, top: 400, width: 640, height: 480 * un, borderRadius: "0 0 0 0", background: C.panel, border: `6px solid ${C.mist}`, overflow: "hidden" }}>
      {rows.map((r, i) => (<div key={i} style={{ position: "absolute", left: 40, top: 50 + i * 130, width: 560 }}>
        <span style={{ font: `700 46px ${FONT_HEAD}`, letterSpacing: "0.1em", color: C.text }}>{r}</span>
        <div style={{ position: "absolute", left: 460, top: -10 }}><CheckMark size={80} p={ease(f, 20 + i * 8, 32 + i * 8)} /></div>
        <div style={{ position: "absolute", left: 0, top: 70, width: 400, height: 10, borderRadius: 5, background: C.line }} />
      </div>))}
    </div>
    <div style={{ position: "absolute", left: 1000, top: 440, opacity: ease(f, 10, 22), transform: `scale(${1 + 0.04 * Math.sin(f / 5)})` }}>
      <svg width="320" height="320" viewBox="0 0 280 280" fill="none" stroke={C.signal} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"><rect x="30" y="80" width="220" height="150" rx="26" fill={`${C.signal}1F`} /><path d="M40 80 L90 40 L240 80" /><circle cx="200" cy="155" r="14" fill={C.signal} /></svg>
      <Label text="Spends" x={0} y={340} w={320} align="center" size={34} color={C.signal} delay={26} />
    </div>
    <div style={{ position: "absolute", left: 1400, top: 440, opacity: ease(f, 16, 28) * (1 - ease(f, 54, 70) * 0.6) }}>
      <svg width="320" height="320" viewBox="0 0 280 280" fill="none" stroke={C.mist} strokeWidth="10" strokeDasharray="20 14" strokeLinecap="round"><rect x="30" y="80" width="220" height="150" rx="26" /><path d="M40 80 L90 40 L240 80" /></svg>
      <div style={{ position: "absolute", left: 90, top: 90 }}><CrossMark size={140} p={ease(f, 40, 56)} /></div>
      <Label text="Never spends" x={-20} y={340} w={360} align="center" size={30} delay={30} />
    </div>
  </>);
};

/** 87 */
const RentTag: React.FC<P> = () => {
  const f = useCurrentFrame();
  const sw = Math.sin(f / 7) * 10 * Math.min(1, ease(f, 12, 24));
  return (<>
    <Background accent={C.alarm} glowX="30%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Rent is very expensive." size={104} x={80} y={150} w={1760} hl={["expensive."]} hlColor={C.alarm} />
    <div style={{ position: "absolute", left: 160, top: 380, transform: `scale(${ease(f, 0, 14, 0.5, 1, EASE.snap)})`, opacity: ease(f, 0, 8) }}>
      <svg width="560" height="520" viewBox="0 0 280 260" fill="none" stroke={C.mist} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round"><path d="M20 120 L140 20 L260 120 V240 H20 Z" fill={`${C.mist}14`} /><rect x="110" y="150" width="60" height="90" rx="6" /><rect x="40" y="130" width="40" height="40" rx="4" /></svg>
      <div style={{ position: "absolute", left: 280, top: 160, width: 150, height: 90, borderRadius: 14, background: C.panel, border: `5px solid ${C.alarm}`, transform: `rotate(${sw}deg)`, transformOrigin: "50% 0", textAlign: "center", font: `700 44px/80px ${FONT_HEAD}`, color: C.alarm }}>{Math.round(ease(f, 16, 60, 900, 1900) / 10) * 10}€</div>
    </div>
    <div style={{ position: "absolute", left: 1000, top: 360, opacity: ease(f, 10, 22) }}>
      {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ position: "absolute", left: i * 130, bottom: -540, width: 90, height: (110 + i * 70) * ease(f, 14 + i * 4, 34 + i * 4), borderRadius: "10px 10px 0 0", background: i > 2 ? C.alarm : C.amber }} />)}
    </div>
    <svg style={{ position: "absolute", left: 1680, top: 380, opacity: ease(f, 30, 42) }} width="150" height="260" viewBox="0 0 60 100" fill="none" stroke={C.alarm} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"><path d="M30 90 V15 M8 38 L30 10 L52 38" /></svg>
    <div style={{ position: "absolute", left: 1700, top: 720, width: 90, height: 90, borderRadius: 45, border: `6px solid ${C.alarm}`, textAlign: "center", font: `700 54px/78px ${FONT_HEAD}`, color: C.alarm, opacity: ease(f, 38, 48), transform: `scale(${1 + 0.1 * Math.sin(f / 4)})` }}>€</div>
  </>);
};

/** 88 */
const BerlinBars: React.FC<P> = () => {
  const f = useCurrentFrame();
  const bars = [{ n: "OTHER CITY", h: 160, c: C.mist }, { n: "GOOD AREA", h: 300, c: C.amber }, { n: "BERLIN", h: 460, c: C.alarm }];
  return (<>
    <Background accent={C.alarm} glowX="70%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Berlin: even higher rent." size={104} x={80} y={150} w={1760} hl={["Berlin:"]} hlColor={C.alarm} />
    <div style={{ position: "absolute", left: 140, top: 420, width: 640, height: 480 }}>
      <svg width="640" height="480" viewBox="0 0 640 480" fill={`${C.line}`} fillOpacity={0.5} stroke={C.mist} strokeWidth="6" strokeLinejoin="round"><path d="M60 80 L240 30 L420 60 L580 160 L540 330 L400 440 L200 420 L70 300 Z" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(f, 0, 14)} /></svg>
      <div style={{ position: "absolute", left: 360 - 40, top: 110 - (1 - ease(f, 10, 22)) * 200, opacity: ease(f, 10, 20) }}><PinIcon size={110} color={C.alarm} /></div>
      <Label text="Berlin" x={300} y={230} size={40} color={C.amber} delay={22} />
    </div>
    {bars.map((b, i) => { const t = ease(f, 12 + i * 5, 36 + i * 5, 0, 1, i === 2 ? EASE.snap : EASE.out); return (<React.Fragment key={i}>
      <div style={{ position: "absolute", left: 960 + i * 300, bottom: 150, width: 220, height: b.h * t, borderRadius: "14px 14px 0 0", background: b.c, boxShadow: i === 2 ? `0 0 ${30 * t}px ${C.alarm}` : "none" }} />
      <div style={{ position: "absolute", left: 940 + i * 300, top: 940, width: 260, textAlign: "center", font: `700 30px ${FONT_HEAD}`, letterSpacing: "0.1em", color: b.c, opacity: ease(f, 20 + i * 5, 32 + i * 5) }}>{b.n}</div>
    </React.Fragment>); })}
  </>);
};

/** 89 */
const ListingsSlip: React.FC<P> = () => {
  const f = useCurrentFrame();
  const slip = ease(f, 24, 44, 0, 1, EASE.in), up = ease(f, 44, 60);
  const Card: React.FC<{ x: number; y: number; r?: number; c?: string; o?: number }> = ({ x, y, r = 0, c = C.line, o = 1 }) => (
    <div style={{ position: "absolute", left: x, top: y, width: 520, height: 300, borderRadius: 26, background: C.panel, border: `6px solid ${c}`, transform: `rotate(${r}deg)`, opacity: o }}>
      <div style={{ position: "absolute", left: 30, top: 30, width: 200, height: 130, borderRadius: 14, background: C.line }} />
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 260, top: 40 + i * 40, width: 220 - i * 60, height: 16, borderRadius: 8, background: C.line }} />)}
      <div style={{ position: "absolute", left: 30, top: 210, width: 300, height: 18, borderRadius: 9, background: C.line }} />
    </div>);
  return (<>
    <Background accent={C.amber} glowX="40%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Not the first place you see." size={96} x={80} y={150} w={1760} hl={["Not"]} hlColor={C.amber} />
    <Card x={160 - (1 - ease(f, 0, 14)) * 500} y={600} r={-3} o={0.5} />
    <Card x={200 - (1 - ease(f, 0, 14)) * 500 + up * -40} y={510 - up * 120} r={2} o={0.8 + up * 0.2} c={up > 0.5 ? C.signal : C.line} />
    <Card x={240 - (1 - ease(f, 0, 14)) * 500 + slip * 1300} y={400 + slip * 60} r={slip * 14} c={C.amber} o={1 - ease(f, 40, 46)} />
    <div style={{ position: "absolute", left: 360 + slip * 1100, top: 380, padding: "8px 34px", borderRadius: 14, border: `6px solid ${C.alarm}`, font: `700 56px ${FONT_HEAD}`, color: C.alarm, letterSpacing: "0.14em", transform: `rotate(-10deg) scale(${ease(f, 36, 44, 2, 1, EASE.snap)})`, opacity: ease(f, 36, 42) * (1 - ease(f, 44, 54)) }}>SOLD</div>
    <svg style={{ position: "absolute", left: 1000 + (1 - ease(f, 10, 28)) * 400 - slip * 300, top: 480 + slip * 80 }} width="150" height="150" viewBox="0 0 100 100" fill={C.amber} opacity={ease(f, 10, 20)}><path d="M20 10 L80 50 L52 56 L66 88 L52 94 L38 62 L20 80 Z" /></svg>
    <Label text="Too late" x={1250} y={720} size={42} color={C.alarm} delay={40} />
    <div style={{ position: "absolute", left: 1250, top: 800, opacity: ease(f, 48, 60) }}><CrossMark size={110} p={ease(f, 48, 62)} /></div>
  </>);
};

/** 90 */
const PriceMarkup: React.FC<P> = () => {
  const f = useCurrentFrame();
  const g = ease(f, 26, 48, 0, 1, EASE.snap);
  return (<>
    <Background accent={C.alarm} glowX="65%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Advertised rent. Higher in practice." size={84} x={80} y={150} w={1760} hl={["Higher"]} hlColor={C.alarm} />
    <Tag x={120 - (1 - ease(f, 0, 14)) * 400} y={470} w={520} h={220} c={C.mist} t="ADVERTISED" size={44} rot={-4 + Math.sin(f / 8) * 2} />
    <div style={{ position: "absolute", left: 160, top: 760, width: 440 * ease(f, 8, 22), height: 24, borderRadius: 12, background: C.mist }} />
    <svg style={{ position: "absolute", left: 700, top: 500 }} width="400" height="200" fill="none" stroke={C.mist} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"><path d="M10 100 H340 M290 50 L350 100 L290 150" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(f, 12, 28)} /></svg>
    <Tag x={1150} y={400 - g * 40} w={620} h={300 + g * 80} c={C.alarm} t="YOU PAY" size={64} rot={3} sc={0.6 + 0.4 * g} op={ease(f, 22, 30)} />
    <div style={{ position: "absolute", left: 1170, top: 800, width: 580 * ease(f, 40, 62), height: 40, borderRadius: 20, background: C.alarm, boxShadow: `0 0 ${20 + 14 * Math.sin(f / 5)}px ${C.alarm}` }} />
  </>);
};


// ---------- Blocks 91-100 ----------
/** 91: dots fall onto a sieve; only Signal dots pass into a tray. */
const SieveDots: React.FC<P> = () => {
  const f = useCurrentFrame();
  const dots = Array.from({ length: 16 }, (_, i) => ({ x: 140 + (i * 97) % 520, good: i % 4 === 0, d: i * 3 }));
  return (<>
    <Background accent={C.signal} glowX="55%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Germany wants quality applicants." size={90} x={80} y={150} w={1760} hl={["quality"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 600 - (1 - ease(f, 0, 12)) * 500, top: 560, width: 700, height: 36, borderRadius: 18, background: C.panel, border: `5px solid ${C.signal}` }}>
      {Array.from({ length: 9 }, (_, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 72, top: 6, width: 18, height: 12, borderRadius: 6, background: C.ink }} />)}
    </div>
    {dots.map((d, i) => { const t = (Math.max(0, f - d.d) % 60) / 28, drop = Math.min(1, t);
      const y = d.good ? 330 + drop * (drop > 0.5 ? 520 : 250) : 330 + Math.min(drop, 0.45) * 480 - Math.max(0, drop - 0.45) * 100;
      const x = d.good ? d.x + 400 - 0 + (drop > 0.5 ? (drop - 0.5) * 0 : 0) : d.x + 300 - Math.max(0, drop - 0.45) * (i % 2 ? 140 : -140);
      return <div key={i} style={{ position: "absolute", left: x, top: y, width: 30, height: 30, borderRadius: 15, background: d.good ? C.signal : C.mist, opacity: f < d.d ? 0 : d.good ? 1 : 1 - Math.max(0, drop - 0.6) * 2.5 }} />; })}
    <div style={{ position: "absolute", left: 1440, top: 640, width: 320, height: 220, borderRadius: "0 0 30px 30px", border: `6px solid ${C.signal}`, borderTop: "none", opacity: ease(f, 8, 20) }}>
      <div style={{ position: "absolute", left: 110, top: 70, opacity: ease(f, 40, 54) }}><CheckMark size={100} p={ease(f, 40, 54)} /></div>
    </div>
    <Label text="Quality only" x={1440} y={890} size={32} color={C.signal} delay={30} />
  </>);
};

/** 92: coin stack grows + plus + second rule card with lock. */
const StackSecondRule: React.FC<P> = () => {
  const f = useCurrentFrame();
  const n = Math.min(9, Math.floor(ease(f, 4, 40, 0, 9.99)));
  const sc = ease(f, 40, 50, 1.08, 1);
  return (<>
    <Background accent={C.amber} glowX="40%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Bigger deposit. Plus a second rule." size={90} x={80} y={150} w={1760} hl={["second", "rule."]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 200, top: 420, transform: `scale(${sc})`, transformOrigin: "50% 100%" }}>
      {Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", left: 0, top: 440 - i * 44, width: 340, height: 60, borderRadius: 30, background: C.amber, border: `5px solid ${C.ink}`, boxShadow: `0 6px 0 #B57A12` }} />)}
    </div>
    <Label text="Larger" x={200} y={960} w={340} align="center" size={40} color={C.amber} delay={20} />
    <div style={{ position: "absolute", left: 700, top: 560, width: 140, height: 140, borderRadius: 70, border: `6px solid ${C.mist}`, textAlign: "center", font: `700 100px/124px ${FONT_HEAD}`, color: C.mist, transform: `rotate(${ease(f, 8, 30, 0, 180)}deg) scale(${ease(f, 8, 22, 0, 1, EASE.snap)})` }}>+</div>
    <div style={{ position: "absolute", left: 960 + (1 - ease(f, 30, 46)) * 800, top: 420, width: 760, height: 460, borderRadius: 32, background: C.panel, border: `7px solid ${C.signal}`, opacity: ease(f, 30, 38) }}>
      <div style={{ position: "absolute", left: 60, top: 70 }}><LockIcon size={220} open={1 - ease(f, 50, 60)} color={C.signal} /></div>
      <div style={{ position: "absolute", left: 330, top: 90, font: `700 48px/1.15 ${FONT_HEAD}`, color: C.text, letterSpacing: "0.06em" }}>SECOND<br />RULE</div>
      {[0, 1].map((i) => <div key={i} style={{ position: "absolute", left: 330, top: 260 + i * 50, width: 340 - i * 100, height: 16, borderRadius: 8, background: C.line }} />)}
    </div>
  </>);
};

/** 93: exam sheet unlocks a door. */
const ExamGate: React.FC<P> = () => {
  const f = useCurrentFrame();
  const mv = ease(f, 36, 56, 0, 1, EASE.inOut);
  const lock = 1 - ease(f, 54, 62);
  return (<>
    <Background accent={C.signal} glowX="65%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Test required to apply." size={104} x={80} y={150} w={1760} hl={["Test"]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 160 - (1 - ease(f, 0, 14)) * 500 + mv * 640, top: 400 + mv * 60, opacity: 1 - ease(f, 58, 66) }}>
      <Sheet x={0} y={0} w={420} h={520} color={C.signal} rows={5} tick={Math.floor(ease(f, 10, 34, 0, 5.99))} />
      <div style={{ position: "absolute", left: 300, top: 300, width: 24, height: 160, background: C.amber, borderRadius: 6, transform: "rotate(35deg)" }} />
    </div>
    <div style={{ position: "absolute", left: 1060, top: 360, width: 500, height: 600, borderRadius: "250px 250px 20px 20px", border: `8px solid ${lock > 0.5 ? C.alarm : C.signal}`, background: lock > 0.5 ? C.panel : `${C.signal}22`, boxShadow: lock > 0.5 ? "none" : `0 0 50px ${C.signal}66` }}>
      <div style={{ position: "absolute", left: 140, top: 300 }}><LockIcon size={220} open={1 - lock} color={lock > 0.5 ? C.alarm : C.signal} /></div>
    </div>
    <div style={{ position: "absolute", left: 1010, top: 330, padding: "4px 20px", background: C.ink, borderRadius: 30, border: `4px solid ${C.alarm}`, font: `700 30px ${FONT_HEAD}`, color: C.alarm, letterSpacing: "0.1em", opacity: ease(f, 14, 26) * lock }}>NO TEST, NO APPLICATION</div>
  </>);
};

/** 94: document stack, APS stamp slams, VERIFIED. */
const ApsStamp: React.FC<P> = () => {
  const f = useCurrentFrame();
  const down = ease(f, 18, 28, 0, 1, EASE.in), land = ease(f, 28, 40);
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Plus APS verification." size={104} x={80} y={150} w={1760} hl={["APS"]} hlColor={C.amber} />
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 200 + i * 28 - (1 - ease(f, i * 3, 12 + i * 3)) * 500, top: 440 + i * 26 }}><Sheet x={0} y={0} w={400} h={480} color={C.mist} rows={4} tick={i === 2 ? 3 : -1} rot={(i - 1) * 4} /></div>)}
    <div style={{ position: "absolute", left: 360, top: 280 + down * 200 - (1 - down) * 30, width: 260, height: 260, borderRadius: 130, border: `10px solid ${C.amber}`, textAlign: "center", font: `700 90px/240px ${FONT_HEAD}`, color: C.amber, background: `${C.ink}CC`, transform: `rotate(${-12}deg) scale(${1 + (1 - down) * 0.3})`, opacity: ease(f, 10, 18) }}>APS</div>
    {land > 0 && land < 1 && <div style={{ position: "absolute", left: 490 - land * 220, top: 610 - land * 220, width: land * 440, height: land * 440, borderRadius: "50%", border: `5px solid ${C.amber}`, opacity: 1 - land }} />}
    <div style={{ position: "absolute", left: 1100, top: 440, opacity: ease(f, 40, 54), transform: `translateX(${(1 - ease(f, 40, 54)) * 100}px)` }}>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${Math.sin(f / 6) * 20}px)` }}><MagnifierIcon size={240} color={C.amber} /></div>
      <div style={{ position: "absolute", left: 40, top: 300, padding: "14px 44px", borderRadius: 50, background: C.signal, color: C.ink, font: `700 52px ${FONT_HEAD}`, letterSpacing: "0.12em" }}>VERIFIED</div>
    </div>
  </>);
};

/** 95: shield blocks a fake consultancy card. */
const ScamShield: React.FC<P> = () => {
  const f = useCurrentFrame();
  const hit = ease(f, 26, 34), shatter = ease(f, 36, 56);
  return (<>
    <Background accent={C.alarm} glowX="35%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="No fake consultancy scams." size={100} x={80} y={150} w={1760} hl={["fake", "scams."]} hlColor={C.alarm} />
    {shatter < 1 && <div style={{ position: "absolute", left: 160 - (1 - ease(f, 0, 12)) * 500 - shatter * 100, top: 400 + shatter * 200, width: 560, height: 360, borderRadius: 28, background: C.panel, border: `7px solid ${C.alarm}`, opacity: 1 - shatter, transform: `rotate(${-shatter * 20}deg)` }}>
      <div style={{ position: "absolute", left: 40, top: 40, font: `700 120px ${FONT_HEAD}`, color: C.alarm }}>$</div>
      <div style={{ position: "absolute", left: 220, top: 70, font: `700 38px ${FONT_HEAD}`, color: C.alarm, letterSpacing: "0.08em" }}>CONSULTANCY<br /><span style={{ color: C.mist, fontSize: 28 }}>GUARANTEED!!</span></div>
      <div style={{ position: "absolute", left: 360, top: 220 }}><WarnIcon size={120} /></div>
    </div>}
    {shatter > 0 && Array.from({ length: 6 }, (_, i) => <div key={i} style={{ position: "absolute", left: 300 + i * 70 + shatter * (i - 3) * 90, top: 500 + shatter * (80 + i * 30), width: 60, height: 60, background: C.alarm, opacity: (1 - shatter) * 0.7, transform: `rotate(${shatter * (i * 50 - 100)}deg)` }} />)}
    <div style={{ position: "absolute", left: 640 + (1 - ease(f, 14, 30, 0, 1, EASE.snap)) * 700 - hit * 0, top: 400, opacity: ease(f, 14, 22) }}><ShieldIcon size={360} /></div>
    <div style={{ position: "absolute", left: 1100, top: 520, opacity: ease(f, 46, 56) }}><CheckMark size={150} p={ease(f, 46, 58)} /></div>
    <Label text="Checked documents" x={1100} y={720} size={44} color={C.signal} delay={50} w={700} />
  </>);
};

/** 96: lanes, barrier with a narrow gap, dots bunch up. */
const RoadLanes: React.FC<P> = () => {
  const f = useCurrentFrame();
  const dots = Array.from({ length: 12 }, (_, i) => ({ lane: i % 4, d: i * 4 }));
  return (<>
    <Background accent={C.alarm} glowX="60%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Roadblock. Bottleneck." size={108} x={80} y={150} w={1760} hl={["Roadblock.", "Bottleneck."]} hlColor={C.alarm} />
    {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: 80, top: 420 + i * 120, width: 1000 * ease(f, i * 2, 14 + i * 2), height: 8, background: C.line }} />)}
    <div style={{ position: "absolute", left: 1100, top: 380, width: 36, height: 500, background: `repeating-linear-gradient(45deg, ${C.alarm} 0 24px, ${C.amber} 24px 48px)`, borderRadius: 8, boxShadow: `0 0 ${20 + 20 * Math.abs(Math.sin(f / 4))}px ${C.alarm}`, opacity: ease(f, 6, 16) }} />
    <div style={{ position: "absolute", left: 1090, top: 600, width: 56, height: 100, background: C.ink }} />
    <div style={{ position: "absolute", left: 1136, top: 626, width: 640 * ease(f, 8, 24), height: 8, background: C.line }} /><div style={{ position: "absolute", left: 1136, top: 666, width: 640 * ease(f, 8, 24), height: 8, background: C.line }} />
    {dots.map((d, i) => { const t = Math.max(0, f - d.d), x = Math.min(1040 - Math.floor(i / 4) * 44, 60 + t * 16);
      const pass = f > 46 + i * 3 && i < 5; const px = pass ? 1160 + (f - 46 - i * 3) * 14 : x, py = pass ? 640 : 440 + d.lane * 120 - 20 + (x > 900 ? (1.5 - d.lane) * -26 : 0);
      return <div key={i} style={{ position: "absolute", left: px, top: py, width: 40, height: 40, borderRadius: 14, background: pass ? C.signal : C.mist, opacity: f < d.d ? 0 : 1 }} />; })}
    <Label text="One at a time" x={1180} y={730} size={36} color={C.amber} delay={40} />
  </>);
};

/** 97: traveller walks a path through four steps to Germany. */
const PathSteps: React.FC<P> = () => {
  const f = useCurrentFrame();
  const pts = [[200, 700], [560, 520], [960, 720], [1320, 520], [1680, 640]];
  const labels = ["TEST", "APS", "ACCOUNT", "APPLY"];
  const walk = ease(f, 18, 70, 0, 4, EASE.inOut);
  const seg = Math.min(3, Math.floor(walk)), u = walk - seg;
  const px = pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * u, py = pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * u;
  return (<>
    <Background accent={C.signal} glowX="75%" />
    <Kicker text="New hurdles" color={C.amber} />
    <Headline text="Still going. More steps." size={104} x={80} y={150} w={1760} hl={["Still", "going."]} hlColor={C.signal} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080" fill="none" stroke={C.line} strokeWidth="10" strokeLinecap="round" strokeDasharray="6 22"><path d={`M${pts[0][0]} ${pts[0][1]} Q380 500 ${pts[1][0]} ${pts[1][1]} T${pts[2][0]} ${pts[2][1]} T${pts[3][0]} ${pts[3][1]} T${pts[4][0]} ${pts[4][1]}`} pathLength={1} strokeDashoffset={1 - ease(f, 0, 14)} /></svg>
    {labels.map((l, i) => { const [x, y] = pts[i], t = ease(f, 6 + i * 4, 18 + i * 4, 0, 1, EASE.snap), done = walk > i + 0.2; return (<React.Fragment key={i}>
      <div style={{ position: "absolute", left: x - 28, top: y - 28, width: 56, height: 56, borderRadius: 28, background: done ? C.signal : C.panel, border: `6px solid ${done ? C.signal : C.amber}`, transform: `scale(${t})` }}>{done && <div style={{ position: "absolute", left: 6, top: 6 }}><CheckMark size={32} p={1} color={C.ink} /></div>}</div>
      <div style={{ position: "absolute", left: x - 120, top: y + (i % 2 ? -100 : 50), width: 240, textAlign: "center", font: `700 34px ${FONT_HEAD}`, letterSpacing: "0.12em", color: C.amber, opacity: ease(f, 10 + i * 4, 22 + i * 4) }}>{l}</div></React.Fragment>); })}
    <div style={{ position: "absolute", left: 1640, top: 460 + Math.sin(f / 4) * 6, opacity: ease(f, 16, 28) }}><PinIcon size={160} color={C.signal} /><Label text="Germany" x={-20} y={170} w={200} align="center" size={30} color={C.signal} /></div>
    <div style={{ position: "absolute", left: px - 22, top: py - 66, width: 44, height: 44, borderRadius: 22, background: C.signal, boxShadow: `0 0 24px ${C.signal}`, opacity: ease(f, 16, 22) }} />
  </>);
};

/** 98: before vs now. */
const BeforeAfter: React.FC<P> = () => {
  const f = useCurrentFrame();
  const dv = ease(f, 14, 30);
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text="It was not like this before." size={96} x={80} y={150} w={1760} hl={["before."]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 120 - (1 - ease(f, 0, 12)) * 400, top: 400, width: 760, height: 520, borderRadius: 30, background: C.panel, border: `6px solid ${C.signal}` }}>
      <Label text="Before" x={40} y={30} size={40} color={C.signal} />
      <svg style={{ position: "absolute", left: 40, top: 200 }} width="680" height="200" fill="none" stroke={C.signal} strokeWidth="10" strokeLinecap="round"><path d="M20 100 H640" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(f, 8, 30)} /><circle cx="20" cy="100" r="16" fill={C.signal} /><circle cx="650" cy="100" r="16" fill={C.signal} opacity={ease(f, 26, 34)} /></svg>
      <div style={{ position: "absolute", left: 300, top: 370, opacity: ease(f, 30, 44) }}><CheckMark size={90} p={ease(f, 32, 46)} /></div>
    </div>
    <div style={{ position: "absolute", left: 1040 + (1 - dv) * 200, top: 400, width: 760, height: 520, borderRadius: 30, background: C.panel, border: `6px solid ${C.amber}`, opacity: ease(f, 12, 24) }}>
      <Label text="Now" x={40} y={30} size={40} color={C.amber} delay={20} />
      <svg style={{ position: "absolute", left: 40, top: 130 }} width="680" height="340" fill="none" stroke={C.amber} strokeWidth="10" strokeLinecap="round"><path d="M20 280 C200 280 120 60 300 60 S 400 280 560 200 S 640 80 660 60" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ease(f, 22, 56)} />{[[20, 280], [300, 60], [440, 230], [660, 60]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="16" fill={C.amber} opacity={ease(f, 26 + i * 8, 34 + i * 8)} />)}</svg>
    </div>
  </>);
};

/** 99: do / don't columns. */
const DoDont: React.FC<P> = () => {
  const f = useCurrentFrame();
  const Col: React.FC<{ x: number; c: string; t: string; ok: boolean }> = ({ x, c, t, ok }) => (
    <div style={{ position: "absolute", left: x, top: 400 + (1 - ease(f, 0, 14)) * 500, width: 760, height: 520, borderRadius: 30, background: C.panel, border: `6px solid ${c}` }}>
      <div style={{ position: "absolute", left: 0, top: 30, width: 760, textAlign: "center", font: `700 44px ${FONT_HEAD}`, letterSpacing: "0.14em", color: c }}>{t}</div>
      {[0, 1, 2].map((i) => { const p = ease(f, 16 + i * 10 + (ok ? 0 : 5), 28 + i * 10 + (ok ? 0 : 5)); return (<div key={i} style={{ position: "absolute", left: 60, top: 140 + i * 120 }}>
        <div style={{ position: "absolute", left: 0, top: 0 }}>{ok ? <CheckMark size={80} p={p} color={c} /> : <CrossMark size={80} p={p} color={c} />}</div>
        <div style={{ position: "absolute", left: 120, top: 28, width: (480 - i * 90) * p, height: 22, borderRadius: 11, background: C.line }} />
      </div>); })}
    </div>);
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text="How to apply. How not to." size={104} x={80} y={150} w={1760} hl={["How", "to", "apply."]} hlColor={C.signal} />
    <Col x={100} c={C.signal} t="HOW TO" ok />
    <Col x={1060} c={C.alarm} t="HOW NOT TO" ok={false} />
    <div style={{ position: "absolute", left: 958, top: 400, width: 4, height: 520 * ease(f, 6, 24), background: C.line }} />
  </>);
};

/** 100: staircase with a climbing dot to a glowing top university. */
const StairsTop: React.FC<P> = () => {
  const f = useCurrentFrame();
  const climb = ease(f, 22, 62, 0, 4, EASE.inOut);
  const k = Math.min(4, Math.floor(climb)), u = climb - k;
  const px = 290 + (k + u) * 260, py = 860 - 56 - (k + Math.min(1, u * 2)) * 90 + 56 - 56;
  const glow = ease(f, 60, 72);
  return (<>
    <Background accent={C.signal} glowX="75%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text="Get into a top university." size={100} x={80} y={150} w={1760} hl={["top", "university."]} hlColor={C.signal} />
    {[0, 1, 2, 3, 4].map((i) => { const t = ease(f, 2 + i * 4, 16 + i * 4); return <div key={i} style={{ position: "absolute", left: 160 + i * 260, top: 860 - i * 90, width: 260, height: 240,  borderRadius: "8px 8px 0 0", border: `6px solid ${i === 4 ? C.signal : C.line}`, background: i === 4 ? `${C.signal}22` : C.panel, opacity: t, transform: `translateY(${(1 - t) * 60}px)` }} />; })}
    <div style={{ position: "absolute", left: px - 24, top: py - 40, width: 48, height: 48, borderRadius: 24, background: C.amber, boxShadow: `0 0 24px ${C.amber}`, opacity: ease(f, 18, 24) }} />
    <div style={{ position: "absolute", left: 1210, top: 110, opacity: ease(f, 54, 68), transform: `scale(${ease(f, 54, 68, 0.6, 1, EASE.snap)})`, filter: `drop-shadow(0 0 ${30 * glow}px ${C.signal})` }}><Building kind={0} color={C.signal} size={300} lit={1} /></div>
    <div style={{ position: "absolute", left: 1540, top: 220, padding: "8px 26px", borderRadius: 30, background: C.signal, color: C.ink, font: `700 40px ${FONT_HEAD}`, letterSpacing: "0.14em", transform: `scale(${ease(f, 64, 74, 0, 1, EASE.snap)})` }}>TOP</div>
  </>);
};


// ---------- Blocks 101-114 ----------
/** 101: envelope opens, admission letter rises, seal. */
const AdmissionLetter: React.FC<P> = () => {
  const f = useCurrentFrame();
  const rise = ease(f, 12, 34, 0, 1, EASE.out), flap = ease(f, 10, 24, 0, 1);
  return (<>
    <Background accent={C.signal} glowX="50%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text="You can get admission." size={104} x={80} y={150} w={1760} hl={["admission."]} hlColor={C.signal} />
    <div style={{ position: "absolute", left: 560, top: 520 + (1 - ease(f, 0, 14)) * 500, width: 800, height: 440 }}>
      <div style={{ position: "absolute", left: 60, top: 40 - rise * 170, width: 680, height: 500, borderRadius: 16, background: C.panel, border: `6px solid ${C.signal}` }}>
        <div style={{ position: "absolute", left: 40, top: 36, width: 600, height: 70, borderRadius: 12, background: C.signal, color: C.ink, textAlign: "center", font: `700 38px/70px ${FONT_HEAD}`, letterSpacing: "0.2em" }}>ADMISSION</div>
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 40, top: 140 + i * 44, width: (380 - i * 80) * ease(f, 24 + i * 5, 36 + i * 5), height: 16, borderRadius: 8, background: C.line }} />)}
        <div style={{ position: "absolute", left: 480, top: 130, width: 130, height: 130, borderRadius: 65, background: C.signal, transform: `scale(${ease(f, 38, 46, 2, 1, EASE.snap)})`, opacity: ease(f, 38, 42) }}><div style={{ position: "absolute", left: 22, top: 22 }}><CheckMark size={86} p={ease(f, 44, 56)} color={C.ink} /></div></div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 120, width: 800, height: 320, borderRadius: 20, background: C.panel, border: `7px solid ${C.signal}`, borderTop: "none" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 800, height: 150, transformOrigin: "50% 100%", transform: `scaleY(${1 - flap * 1.6}) `, background: C.panel, borderTop: `7px solid ${C.signal}`, clipPath: "polygon(0 0,100% 0,50% 100%)" }} />
    </div>
    <svg style={{ position: "absolute", left: 1500, top: 380, opacity: ease(f, 50, 60) }} width="120" height="120" viewBox="0 0 100 100" fill={C.amber} transform={`rotate(${f * 3})`}><path d="M50 5 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38 Z" /></svg>
  </>);
};

/** 102: ring gauge fills to 95 %. */
const Ring95: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const c = s.counters?.[0] ?? { from: 0, to: 95, display: "95%" };
  const p = ease(f, 8, 44, 0, 0.95, EASE.inOut);
  const R = 220, L = 2 * Math.PI * R;
  return (<>
    <Background accent={C.signal} glowX="35%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text="95% success rate. Reach out." size={96} x={80} y={150} w={1760} hl={["95%"]} hlColor={C.signal} />
    <svg style={{ position: "absolute", left: 160, top: 360 }} width="560" height="560" viewBox="0 0 560 560" fill="none"><circle cx="280" cy="280" r={R} stroke={C.line} strokeWidth="30" /><circle cx="280" cy="280" r={R} stroke={C.signal} strokeWidth="30" strokeLinecap="round" strokeDasharray={L} strokeDashoffset={L * (1 - p)} transform="rotate(-90 280 280)" style={{ filter: `drop-shadow(0 0 ${14 + 10 * ease(f, 44, 56)}px ${C.signal})` }} /></svg>
    <Counter from={c.from} to={c.to} display={c.display} x={160} y={520} w={560} size={170} color={C.text} frames={36} delay={8} />
    <Label text="Success" x={160} y={730} w={560} align="center" size={34} delay={30} />
    <div style={{ position: "absolute", left: 900 + (1 - ease(f, 52, 66)) * 700, top: 560, padding: "26px 56px", borderRadius: 70, background: C.panel, border: `6px solid ${C.amber}`, font: `700 44px ${FONT_HEAD}`, letterSpacing: "0.1em", color: C.amber, opacity: ease(f, 52, 60) }}>LINK IN THE DESCRIPTION  ↓</div>
  </>);
};

/** 103: Instagram-style camera tile + follow button. Lower third added by Storyboard. */
const FollowCard: React.FC<P> = () => {
  const f = useCurrentFrame();
  const tapped = f > 40;
  return (<>
    <Background accent={C.amber} glowX="40%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text="Find me on Instagram." size={104} x={80} y={150} w={1760} hl={["Instagram."]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 640, top: 340, transform: `scale(${ease(f, 0, 14, 0.5, 1, EASE.snap)})`, opacity: ease(f, 0, 8) }}>
      <div style={{ width: 300, height: 300, borderRadius: 80, border: `12px solid ${C.amber}`, background: `${C.amber}14`, position: "relative" }}>
        <div style={{ position: "absolute", left: 70, top: 70, width: 160, height: 160, borderRadius: 80, border: `12px solid ${C.amber}` }} />
        <div style={{ position: "absolute", left: 218, top: 44, width: 26, height: 26, borderRadius: 13, background: C.amber }} />
      </div>
    </div>
    <div style={{ position: "absolute", left: 1040, top: 430 - 0, width: 520, height: 130, borderRadius: 30, background: tapped ? C.panel : C.signal, border: `6px solid ${C.signal}`, color: tapped ? C.signal : C.ink, textAlign: "center", font: `700 52px/118px ${FONT_HEAD}`, letterSpacing: "0.1em", transform: `translateX(${(1 - ease(f, 12, 28)) * 600}px) scale(${1 - 0.06 * Math.sin(Math.min(1, Math.max(0, (f - 38) / 8)) * Math.PI)})`, opacity: ease(f, 12, 22) }}>{tapped ? "✓ FOLLOWING" : "FOLLOW"}</div>
    <svg style={{ position: "absolute", left: 1400 - ease(f, 24, 38) * 80, top: 530 + (1 - ease(f, 24, 38)) * 120, opacity: ease(f, 24, 30) }} width="110" height="110" viewBox="0 0 100 100" fill={C.text}><path d="M20 10 L80 50 L52 56 L66 88 L52 94 L38 62 L20 80 Z" /></svg>
    {Array.from({ length: 5 }, (_, i) => { const t = ((f - 40 - i * 6) % 50) / 50; return f > 40 + i * 6 ? <div key={i} style={{ position: "absolute", left: 1100 + i * 90, top: 400 - t * 220, font: `700 50px ${FONT_HEAD}`, color: i % 2 ? C.alarm : C.amber, opacity: 1 - t }}>{i % 2 ? "♥" : "+"}</div> : null; })}
  </>);
};

/** 104: code cards streaming, key unlocks padlock, university lights. */
const CodeCards: React.FC<P> = () => {
  const f = useCurrentFrame();
  const open = ease(f, 30, 42);
  return (<>
    <Background accent={C.signal} glowX="55%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text="Cheat codes for universities." size={96} x={80} y={150} w={1760} hl={["Cheat", "codes"]} hlColor={C.signal} />
    {[0, 1, 2, 3].map((i) => { const x = ease(f, i * 4, 18 + i * 4, -500, 140 + (i % 2) * 40, EASE.out); return (
      <div key={i} style={{ position: "absolute", left: x, top: 380 + i * 130, width: 520, height: 100, borderRadius: 20, background: C.panel, border: `5px solid ${C.line}` }}>
        <div style={{ position: "absolute", left: 24, top: 30, font: `500 30px ${FONT_BODY}`, color: C.mist, letterSpacing: "0.06em" }}>{["ADMIT_01 ▸ ****", "DEADLINE ▸ ****", "DOCS_OK ▸ ****", "APS_TIP ▸ ****"][i]}</div>
        <svg style={{ position: "absolute", right: 20, top: 20 }} width="60" height="60" viewBox="0 0 100 100" fill="none" stroke={C.amber} strokeWidth="9" strokeLinecap="round"><circle cx="32" cy="50" r="18" /><path d="M50 50 H92 M78 50 V68 M64 50 V62" /></svg>
      </div>); })}
    <div style={{ position: "absolute", left: 800, top: 480 }}><LockIcon size={300} open={open} color={C.amber} /></div>
    <div style={{ position: "absolute", left: 1260, top: 400, opacity: ease(f, 44, 56), transform: `scale(${ease(f, 44, 56, 0.6, 1, EASE.snap)})`, filter: `drop-shadow(0 0 ${24 * open}px ${C.signal})` }}><Building kind={0} color={C.signal} size={420} lit={1} /></div>
  </>);
};

/** 105: comment box types Germany, Post tapped. */
const CommentBubble: React.FC<P> = () => {
  const f = useCurrentFrame();
  const word = "Germany";
  const n = Math.min(word.length, Math.floor(ease(f, 14, 44, 0, word.length + 0.99)));
  const tap = ease(f, 54, 62);
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text={'Comment “Germany”.'} size={108} x={80} y={150} w={1760} hl={["“Germany”."]} hlColor={C.amber} />
    <div style={{ position: "absolute", left: 260, top: 440 + (1 - ease(f, 0, 14)) * 500, width: 1000, height: 200, borderRadius: 30, background: C.panel, border: `6px solid ${C.signal}` }}>
      <div style={{ position: "absolute", left: 40, top: 50, width: 100, height: 100, borderRadius: 50, border: `6px solid ${C.mist}` }} />
      <div style={{ position: "absolute", left: 180, top: 52, font: `700 70px/96px ${FONT_HEAD}`, color: C.text }}>{word.slice(0, n)}<span style={{ opacity: Math.floor(f / 8) % 2 ? 0 : 1, color: C.signal }}>|</span></div>
    </div>
    <div style={{ position: "absolute", left: 1320, top: 480, width: 300, height: 120, borderRadius: 60, background: C.amber, color: C.ink, textAlign: "center", font: `700 50px/120px ${FONT_HEAD}`, letterSpacing: "0.1em", opacity: ease(f, 20, 30), transform: `scale(${1 - 0.08 * Math.sin(tap * Math.PI)})` }}>POST</div>
    <div style={{ position: "absolute", left: 1400 + (1 - ease(f, 44, 56)) * 120, top: 560 + (1 - ease(f, 44, 56)) * 120, opacity: ease(f, 44, 52) }}><svg width="100" height="100" viewBox="0 0 100 100" fill={C.text}><path d="M20 10 L80 50 L52 56 L66 88 L52 94 L38 62 L20 80 Z" /></svg></div>
    <div style={{ position: "absolute", left: 1280, top: 250 - ease(f, 60, 72) * 40, opacity: ease(f, 60, 66), transform: `scale(${ease(f, 60, 68, 0.4, 1, EASE.snap)})` }}><Bubble size={220} color={C.signal} /><div style={{ position: "absolute", left: 66, top: 52 }}><CheckMark size={90} p={ease(f, 64, 76)} /></div></div>
  </>);
};

/** 106: heart pulses inside a dashed ring. */
const ThanksHeart: React.FC<P> = () => {
  const f = useCurrentFrame();
  const beat = 1 + 0.08 * Math.max(0, Math.sin(f / 5)) + 0.05 * Math.max(0, Math.sin((f - 30) / 5));
  return (<>
    <Background accent={C.alarm} glowX="50%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text="Thank you for watching." size={100} x={80} y={150} w={1760} hl={["Thank", "you"]} hlColor={C.alarm} />
    <svg style={{ position: "absolute", left: 640, top: 300 }} width="640" height="640" viewBox="0 0 640 640" fill="none" stroke={C.line} strokeWidth="8" strokeDasharray="14 22" strokeLinecap="round" opacity={ease(f, 0, 12)}><circle cx="320" cy="320" r="290" transform={`rotate(${f * 0.8} 320 320)`} /></svg>
    <svg style={{ position: "absolute", left: 710, top: 380 }} width="500" height="500" viewBox="0 0 100 100" fill={`${C.alarm}26`} stroke={C.alarm} strokeWidth="5" strokeLinejoin="round" transform={`scale(${beat * ease(f, 2, 16, 0.4, 1, EASE.snap)})`}><path d="M50 84 C20 62 8 46 8 32 A22 22 0 0 1 50 24 A22 22 0 0 1 92 32 C92 46 80 62 50 84 Z" /></svg>
    {Array.from({ length: 8 }, (_, i) => { const t = ((f / 70 + i / 8) % 1); return <div key={i} style={{ position: "absolute", left: 520 + (i * 163) % 880, top: 880 - t * 460, width: 14, height: 14, borderRadius: 7, background: i % 2 ? C.amber : C.alarm, opacity: (1 - t) * ease(f, 20, 34) }} />; })}
    <Label text="Thank you" x={640} y={950} w={640} align="center" size={38} color={C.mist} delay={30} />
  </>);
};

/** 107: subscribe button + bell. */
const SubscribeBell: React.FC<P> = () => {
  const f = useCurrentFrame();
  const done = f > 34, ring = ease(f, 36, 70);
  return (<>
    <Background accent={C.alarm} glowX="45%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text="Subscribe. See you again." size={104} x={80} y={150} w={1760} hl={["Subscribe."]} hlColor={C.alarm} />
    <div style={{ position: "absolute", left: 260 + ease(f, 0, 16, -700, 0, EASE.snap), top: 480, width: 640, height: 170, borderRadius: 85, background: done ? C.panel : C.alarm, border: `6px solid ${done ? C.mist : C.alarm}`, color: done ? C.mist : C.text, textAlign: "center", font: `700 62px/158px ${FONT_HEAD}`, letterSpacing: "0.1em", transform: `scale(${1 - 0.06 * Math.sin(Math.min(1, Math.max(0, (f - 30) / 8)) * Math.PI)})` }}>{done ? "SUBSCRIBED" : "SUBSCRIBE"}</div>
    <svg style={{ position: "absolute", left: 720 + (1 - ease(f, 18, 32)) * 250, top: 600 + (1 - ease(f, 18, 32)) * 160, opacity: ease(f, 18, 24) }} width="120" height="120" viewBox="0 0 100 100" fill={C.text}><path d="M20 10 L80 50 L52 56 L66 88 L52 94 L38 62 L20 80 Z" /></svg>
    <div style={{ position: "absolute", left: 1180, top: 420, transformOrigin: "50% 10%", transform: `rotate(${Math.sin(f / 3) * 18 * (1 - ring) * (f > 36 ? 1 : 0)}deg) scale(${ease(f, 20, 34, 0.4, 1, EASE.snap)})`, opacity: ease(f, 20, 28) }}>
      <svg width="320" height="320" viewBox="0 0 100 100" fill={`${C.amber}22`} stroke={C.amber} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><path d="M50 12 C30 12 24 30 24 46 C24 62 18 68 12 74 H88 C82 68 76 62 76 46 C76 30 70 12 50 12 Z" /><path d="M42 82 Q50 94 58 82" /></svg>
      {f > 36 && <><div style={{ position: "absolute", left: -40, top: 60, width: 30, height: 6, background: C.amber, borderRadius: 3, transform: "rotate(-30deg)", opacity: 1 - ring }} /><div style={{ position: "absolute", right: -40, top: 60, width: 30, height: 6, background: C.amber, borderRadius: 3, transform: "rotate(30deg)", opacity: 1 - ring }} /></>}
    </div>
  </>);
};

/** 108: paper plane glides along a curved path to a Germany pin. */
const LuckPlane: React.FC<P> = () => {
  const f = useCurrentFrame();
  const t = ease(f, 6, 60, 0, 1, EASE.inOut);
  const x = 200 + t * 1200, y = 760 - Math.sin(t * Math.PI) * 330 - t * 160;
  return (<>
    <Background accent={C.signal} glowX="75%" />
    <Kicker text="Resolve" color={C.amber} />
    <Headline text="All the best for Germany." size={104} x={80} y={150} w={1760} hl={["best"]} hlColor={C.signal} />
    <svg style={{ position: "absolute", left: 0, top: 0 }} width="1920" height="1080" fill="none" stroke={C.line} strokeWidth="8" strokeDasharray="4 22" strokeLinecap="round"><path d="M200 800 Q800 150 1400 640" pathLength={1} strokeDashoffset={1 - ease(f, 2, 60)} /></svg>
    <div style={{ position: "absolute", left: x - 80, top: y - 120, transform: `rotate(${-30 + t * 60}deg)`, opacity: ease(f, 0, 8) }}><PlaneIcon size={170} /></div>
    <div style={{ position: "absolute", left: 1440, top: 400, opacity: ease(f, 20, 34), transform: `scale(${ease(f, 20, 34, 0.5, 1, EASE.snap)}) rotate(${Math.sin(f / 7) * 3}deg)` }}><PinIcon size={300} color={C.amber} /></div>
    <Label text="Germany" x={1440} y={720} w={300} align="center" size={40} color={C.amber} delay={26} />
    <div style={{ position: "absolute", left: 1760, top: 450, opacity: ease(f, 62, 72) }}><CheckMark size={100} p={ease(f, 62, 76)} /></div>
    {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 1420 + i * 110, top: 360 - (i % 2) * 40, width: 20, height: 20, background: C.amber, transform: `rotate(45deg) scale(${Math.max(0, Math.sin((f - 66 - i * 4) / 6))})` }} />)}
  </>);
};

/** 109-114: one continuous end card. Absolute frame = (id - 109) * 90 + local frame. */
const EndCard: React.FC<P> = ({ s }) => {
  const lf = useCurrentFrame();
  const f = (s.id - 109) * 90 + lf;
  const END = 5 * 90 + 58;
  const name = ease(f, 0, 18, 0, 1, EASE.out);
  const cards = [
    { t: "Subscribe", icon: <svg width="70" height="70" viewBox="0 0 100 100" fill={`${C.alarm}33`} stroke={C.alarm} strokeWidth="7" strokeLinejoin="round"><rect x="8" y="22" width="84" height="56" rx="14" /><path d="M42 38 L64 50 L42 62 Z" fill={C.alarm} /></svg> },
    { t: 'Comment “Germany”', icon: <Bubble size={70} color={C.signal} /> },
    { t: "Link in the description", icon: <svg width="70" height="70" viewBox="0 0 100 100" fill="none" stroke={C.amber} strokeWidth="9" strokeLinecap="round"><path d="M42 58 L58 42 M36 50 L24 62 A14 14 0 0 0 44 82 L56 70 M64 50 L76 38 A14 14 0 0 0 56 18 L44 30" /></svg> },
  ];
  return (<>
    <Background accent={C.amber} glowX="50%" />
    <svg style={{ position: "absolute", left: 360, top: -90 }} width="1200" height="1200" viewBox="0 0 1200 1200" fill="none" stroke={C.line} strokeWidth="4" strokeDasharray="10 18" opacity={0.7 * ease(f, 4, 24)}><circle cx="600" cy="600" r={380 + 24 * Math.sin((f / 180) * Math.PI * 2)} transform={`rotate(${f * 0.2} 600 600)`} /></svg>
    <div style={{ position: "absolute", left: 0, top: 250, width: 1920, textAlign: "center", opacity: name, transform: `translateY(${(1 - name) * 60}px)` }}>
      <span style={{ display: "inline-block", width: 36, height: 36, borderRadius: 18, background: C.amber, marginRight: 28, verticalAlign: "middle" }} />
      <span style={{ font: `700 150px ${FONT_HEAD}`, color: C.text, verticalAlign: "middle" }}>Vinoth</span>
    </div>
    <div style={{ position: "absolute", left: 0, top: 470, width: 1920, textAlign: "center", font: `500 48px ${FONT_BODY}`, color: C.mist, opacity: ease(f, 14, 30) }}>Study in Germany: plan before you go.</div>
    {cards.map((c, i) => { const t = ease(f, 100 + i * 4, 118 + i * 4, 0, 1, EASE.out); return (
      <div key={i} style={{ position: "absolute", left: 180 + i * 540, top: 700 + (1 - t) * 80, width: 480, height: 160, borderRadius: 24, background: C.panel, border: `4px solid ${C.line}`, opacity: t, display: "flex", alignItems: "center", gap: 24, padding: "0 30px", boxSizing: "border-box" }}>
        {c.icon}<span style={{ font: `700 34px/1.15 ${FONT_HEAD}`, color: C.text }}>{c.t}</span>
      </div>); })}
    <div style={{ position: "absolute", inset: 0, background: C.ink, opacity: ease(f, END - 15, END, 0, 1) }} />
  </>);
};

/** Fallback for layouts not built yet: kicker, headline, counter or icon with rotating rings. */
const Generic: React.FC<P> = ({ s }) => {
  const f = useCurrentFrame();
  const a = accentOf(s);
  const c = s.counters?.[0];
  const icon = a === C.signal ? <ShieldIcon size={300} /> : <WarnIcon size={300} />;
  return (<>
    <Background accent={a} />
    <Kicker text={s.act.replace(/^\d+ /, "")} color={C.amber} />
    <Headline text={s.headline} size={130} x={80} y={300} w={1000} hl={hlWords(s.headline)} hlColor={a} />
    <Ring cx={1500} cy={520} r={290} color={C.line} sw={6} />
    <Ring cx={1500} cy={520} r={230} color={a} sw={8} dash="4 22" rot={1.2} />
    {c ? <Counter from={c.from} to={c.to} x={1200} y={430} w={600} size={200} color={a} /> :
      <div style={{ position: "absolute", left: 1350, top: 370 + Math.sin(f / 10) * 8, opacity: ease(f, 4, 16) }}>{icon}</div>}
  </>);
};

export const LAYOUTS: Record<string, React.FC<P>> = {
  "centre-hero": CentreHero,
  "timeline-horizontal": Timeline,
  "left-text-right-card": LeftTextCard,
  "three-columns": ThreeColumns,
  "left-headline-right-lock": LeftHeadlineLock,
  "number-over-icon-row": NumberOverIconRow,
  "grid-left-text-right": GridLeft,
  "diagonal-route": DiagonalRoute,
  "full-width-line-chart": LineChart,
  "arc-centre": ArcCentre,
  "left-number-right-stack": LeftNumberRightStack,
  "ring-centre": RingCentre,
  "split-top-bottom": SplitTopBottom,
  "centre-timer": CentreTimer,
  "two-cards": TwoCards,
  "loop-centre": LoopCentre,
  "quote-left": QuoteLeft,
  "bubble-cascade": BubbleCascade,
  "headline-left-map-right": HeadlineMap,
  "two-year-cards": TwoYearCards,
  "bars-left-sheet-right": BarsSheet,
  "exam-sheet-centre": ExamSheetCentre,
  "two-circles-apart": TwoCirclesApart,
  "window-card-arrow": WindowCardArrow,
  "headline-left-target-right": HeadlineTarget,
  "gauge-centre": GaugeCentre,
  "funnel-left-check-right": FunnelCheck,
  "arrow-between-cards": ArrowBetweenCards,
  "document-stack-scan": DocumentStackScan,
  "gate-closing-vs-open": GateClosing,
  "flood-left-wall-right": FloodWall,
  "scale-balance": ScaleBalance,
  "three-step-pipeline": Pipeline,
  "sheet-to-letter": SheetToLetter,
  "letter-vs-visa-split": LetterVisa,
  "fork-split": ForkSplit,
  "question-centre-chips": QuestionChips,
  "signpost-left-headline-right": SignpostLeft,
  "price-tag-centre": PriceTag,
  "meter-left-building-right": MeterBuilding,
  "stairs-down-private": StairsDown,
  "price-range-centre": PriceRange,
  "plus-equation": PlusEquation,
  "megaphone-arrows": MegaphoneArrows,
  "stop-sign-centre": StopSign,
  "ledger-rows": Ledger,
  "globe-pins": GlobePins,
  "chips-row-english": ChipsRow,
  "echo-cgpa-left-research-right": EchoCgpa,
  "profile-card-slot": ProfileSlot,
  "browser-window-signup": BrowserSignup,
  "network-join-left-bubble-right": NetworkBubble,
  "chat-thread-counter": ChatCounter,
  "group-ring-forming": GroupRing,
  "timeline-deadline-bar": DeadlineBar,
  "campus-skyline-row": Skyline,
  "two-column-types": TwoColumnTypes,
  "level-ladder": LevelLadder,
  "microscope-spotlight": MicroSpot,
  "rank-bars-centre": RankBars,
  "admission-letter-seal": AdmissionLetter,
  "ring-95-gauge": Ring95,
  "social-follow-card": FollowCard,
  "code-cards-stream": CodeCards,
  "comment-bubble-typing": CommentBubble,
  "thanks-heart-ring": ThanksHeart,
  "subscribe-bell-button": SubscribeBell,
  "luck-plane-flag": LuckPlane,
  "endcard": EndCard,
  "sieve-dots-filter": SieveDots,
  "stack-grows-second-rule": StackSecondRule,
  "exam-sheet-gate": ExamGate,
  "aps-stamp-check": ApsStamp,
  "scam-shield-block": ScamShield,
  "roadblock-lanes": RoadLanes,
  "path-steps-flag": PathSteps,
  "before-after-split": BeforeAfter,
  "do-dont-columns": DoDont,
  "stairs-to-top-university": StairsTop,
  "description-box-team": DescriptionBox,
  "resume-send-badge": ResumeSend,
  "vault-up-arrow": VaultUp,
  "two-counters-split": TwoCounters,
  "coin-drop-question": CoinDrop,
  "expense-ticks": ExpenseTicks,
  "rent-tag-house": RentTag,
  "berlin-pin-rent-bars": BerlinBars,
  "listings-slip-away": ListingsSlip,
  "price-tag-markup": PriceMarkup,
  "magnifier-over-pins": MagnifierPins,
  "germany-map-pins": GermanyPins,
  "remote-pin-empty": RemotePin,
  "fewer-bars-down": FewerBars,
  "split-study-work": SplitStudyWork,
  "week-calendar-halves": WeekHalves,
  "contact-card-arrow-down": ContactCard,
  "gate-public-check": GatePublic,
  "private-crossed-out": PrivateOut,
  "three-cards-row": ThreeCards,
  "rung-highlight-tags": RungTags,
  "degree-scroll-badge": DegreeScroll,
  "toolbox-open": ToolboxOpen,
  "skills-to-briefcase": SkillsBriefcase,
  "ghost-flask-question": GhostFlask,
  "card-swap-arrow": CardSwap,
  "wallet-shield-left-text-right": WalletShield,
  "note-one-globe-later": NoteOne,
  "check-grid": CheckGrid,
  "podium-top3-centre": PodiumTop3,
};
export const pickLayout = (name: string) => LAYOUTS[name] ?? Generic;
