import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
  Audio,
  staticFile,
} from "remotion";

// ── 디자인 토큰 ──────────────────────────────────────────────
const T = {
  bgDark: "#093944",
  teal: "#00C2B5",
  tealDk: "#00857C",
  white: "#FFFFFF",
  offWhite: "rgba(255,255,255,0.85)",
  dim: "rgba(255,255,255,0.45)",
  font: "'DM Sans', -apple-system, sans-serif",
  mono: "'DM Mono', monospace",
};

// ── 유틸 ─────────────────────────────────────────────────────
function fadeIn(frame, fps, delay = 0, duration = 0.4) {
  return interpolate(frame, [delay * fps, (delay + duration) * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

function slideUp(frame, fps, delay = 0) {
  const s = spring({ frame: frame - delay * fps, fps, config: { damping: 18, stiffness: 120 } });
  return interpolate(s, [0, 1], [60, 0]);
}

// ── Scene 1: Hook (0~5초) ─────────────────────────────────────
function Scene1() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{
      background: T.bgDark,
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      gap: 36,
      padding: "0 80px",
    }}>
      <svg style={{ position: "absolute", inset: 0, opacity: 0.04 }} width="100%" height="100%">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div style={{ opacity: fadeIn(frame, fps, 0, 0.5), transform: `translateY(${slideUp(frame, fps, 0)}px)`, textAlign: "center" }}>
        <p style={{ fontFamily: T.font, fontSize: 36, fontWeight: 700, color: T.teal, letterSpacing: "3px", textTransform: "uppercase", margin: 0 }}>
          AI Contract Review
        </p>
      </div>

      <div style={{ opacity: fadeIn(frame, fps, 0.5, 0.5), transform: `translateY(${slideUp(frame, fps, 0.5)}px)`, textAlign: "center" }}>
        <h1 style={{ fontFamily: T.font, fontSize: 100, fontWeight: 800, color: T.white, letterSpacing: "-0.03em", lineHeight: 1.1, margin: 0 }}>
          Did you just<br />
          <span style={{ color: T.teal }}>sign without<br />reading?</span>
        </h1>
      </div>

      <div style={{ opacity: fadeIn(frame, fps, 1.2, 0.5), transform: `translateY(${slideUp(frame, fps, 1.2)}px)`, textAlign: "center" }}>
        <p style={{ fontFamily: T.font, fontSize: 40, color: T.offWhite, margin: 0, lineHeight: 1.5 }}>
          AI spots risky clauses<br />in 30 seconds.
        </p>
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 2: 문제 제시 (5~12초) ──────────────────────────────
function Scene2() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const problems = [
    { ko: "Unilateral termination clause", risk: "HIGH RISK", color: "#FF4C4C" },
    { ko: "Unlimited liability for damages", risk: "HIGH RISK", color: "#FF4C4C" },
    { ko: "Full IP ownership transfer", risk: "CAUTION", color: "#FFB300" },
  ];

  return (
    <AbsoluteFill style={{
      background: "#050F14",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      gap: 40,
      padding: "0 80px",
    }}>
      <div style={{ opacity: fadeIn(frame, fps, 0, 0.4), transform: `translateY(${slideUp(frame, fps, 0)}px)`, textAlign: "center" }}>
        <p style={{ fontFamily: T.font, fontSize: 40, color: T.dim, margin: 0 }}>
          Did you notice<br />these clauses?
        </p>
      </div>

      {problems.map((p, i) => {
        const opacity = fadeIn(frame, fps, 0.4 + i * 0.4, 0.4);
        const y = slideUp(frame, fps, 0.4 + i * 0.4);
        return (
          <div key={i} style={{
            opacity,
            transform: `translateY(${y}px)`,
            width: "100%",
            background: "rgba(255,255,255,0.04)",
            border: `1px solid ${p.color}44`,
            borderLeft: `8px solid ${p.color}`,
            borderRadius: 16,
            padding: "36px 48px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
            <span style={{ fontFamily: T.font, fontSize: 34, color: T.white, fontWeight: 600 }}>{p.ko}</span>
            <span style={{ fontFamily: T.mono, fontSize: 24, color: p.color, fontWeight: 700, letterSpacing: "1px", flexShrink: 0, marginLeft: 24 }}>{p.risk}</span>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

// ── Scene 3: 솔루션 (12~22초) ────────────────────────────────
function Scene3() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const features = [
    { icon: "⚡", title: "30-sec Analysis", desc: "Upload PDF → Instant results" },
    { icon: "🔍", title: "Risk Classification", desc: "High / Caution / Normal" },
    { icon: "🌐", title: "Korean + English", desc: "Bilingual summary" },
  ];

  return (
    <AbsoluteFill style={{
      background: T.bgDark,
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      gap: 80,
      padding: "0 80px",
    }}>
      <div style={{ opacity: fadeIn(frame, fps, 0, 0.5), transform: `translateY(${slideUp(frame, fps, 0)}px)`, textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginBottom: 16 }}>
          <svg width="80" height="80" viewBox="0 0 28 28" fill="none">
            <path d="M14 2C7.373 2 2 7.373 2 14s5.373 12 12 12 12-5.373 12-12S20.627 2 14 2z" fill={T.teal} opacity="0.2" />
            <path d="M14 6l5 8H9l5-8z" fill={T.teal} />
            <path d="M9 14h10l-3 6H12l-3-6z" fill={T.tealDk} />
          </svg>
          <span style={{ fontFamily: T.font, fontSize: 80, fontWeight: 800, color: T.white, letterSpacing: "0.1em" }}>CLAUZE</span>
        </div>
        <p style={{ fontFamily: T.font, fontSize: 34, color: T.teal, margin: 0 }}>AI-powered Korean Contract Review</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 32, width: "100%" }}>
        {features.map((f, i) => {
          const opacity = fadeIn(frame, fps, 0.6 + i * 0.35, 0.4);
          const y = slideUp(frame, fps, 0.6 + i * 0.35);
          return (
            <div key={i} style={{
              opacity,
              transform: `translateY(${y}px)`,
              background: "rgba(255,255,255,0.06)",
              border: `1px solid rgba(0,194,181,0.3)`,
              borderRadius: 20,
              padding: "40px 48px",
              display: "flex",
              alignItems: "center",
              gap: 36,
            }}>
              <div style={{ fontSize: 64, flexShrink: 0 }}>{f.icon}</div>
              <div>
                <div style={{ fontFamily: T.font, fontSize: 40, fontWeight: 800, color: T.white, marginBottom: 8 }}>{f.title}</div>
                <div style={{ fontFamily: T.font, fontSize: 30, color: T.dim }}>{f.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 4: Pricing (22~28초) ───────────────────────────────
function Scene4() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const plans = [
    { name: "Free", price: "$0", period: "/mo", desc: "1 free review/month", featured: false },
    { name: "Pro", price: "$11.99", period: "/mo", desc: "Unlimited reviews", featured: true },
    { name: "Single", price: "$6.99", period: "/use", desc: "Pay per review", featured: false },
  ];

  return (
    <AbsoluteFill style={{
      background: "#050F14",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      gap: 48,
      padding: "0 80px",
    }}>
      <div style={{ opacity: fadeIn(frame, fps, 0, 0.4), transform: `translateY(${slideUp(frame, fps, 0)}px)`, textAlign: "center" }}>
        <p style={{ fontFamily: T.font, fontSize: 48, fontWeight: 700, color: T.white, margin: 0 }}>
          Pay only for<br />what you need.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28, width: "100%" }}>
        {plans.map((p, i) => {
          const opacity = fadeIn(frame, fps, 0.3 + i * 0.25, 0.4);
          const y = slideUp(frame, fps, 0.3 + i * 0.25);
          return (
            <div key={i} style={{
              opacity,
              transform: `translateY(${y}px)`,
              background: p.featured ? T.bgDark : "rgba(255,255,255,0.04)",
              border: p.featured ? `3px solid ${T.teal}` : "1px solid rgba(255,255,255,0.1)",
              borderRadius: 20,
              padding: "40px 56px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              boxShadow: p.featured ? `0 12px 40px rgba(0,194,181,0.2)` : "none",
            }}>
              <div>
                <div style={{ fontFamily: T.font, fontSize: 30, fontWeight: 700, color: p.featured ? T.teal : T.dim, marginBottom: 6 }}>{p.name}</div>
                <div style={{ fontFamily: T.font, fontSize: 28, color: p.featured ? T.offWhite : T.dim }}>{p.desc}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontFamily: T.mono, fontSize: p.featured ? 52 : 42, fontWeight: 800, color: T.white, letterSpacing: "-0.02em" }}>{p.price}</div>
                <div style={{ fontFamily: T.font, fontSize: 24, color: T.dim }}>{p.period}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

// ── Scene 5: CTA (28~30초) ───────────────────────────────────
function Scene5() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pulse = interpolate(
    Math.sin((frame / fps) * Math.PI * 2),
    [-1, 1], [0.97, 1.03]
  );

  return (
    <AbsoluteFill style={{
      background: T.bgDark,
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      gap: 48,
      padding: "0 80px",
    }}>
      <div style={{ opacity: fadeIn(frame, fps, 0, 0.4), textAlign: "center" }}>
        <p style={{ fontFamily: T.font, fontSize: 36, color: T.teal, letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 24px" }}>
          Start for free
        </p>
        <h2 style={{ fontFamily: T.font, fontSize: 88, fontWeight: 800, color: T.white, letterSpacing: "-0.03em", margin: "0 0 56px", lineHeight: 1.1 }}>
          First review<br />is <span style={{ color: T.teal }}>free.</span>
        </h2>
        <div style={{
          transform: `scale(${pulse})`,
          background: T.teal,
          borderRadius: 60,
          padding: "32px 72px",
          display: "inline-block",
        }}>
          <span style={{ fontFamily: T.mono, fontSize: 38, fontWeight: 700, color: "#000", letterSpacing: "0.03em" }}>
            clauze-ai.vercel.app
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ── 메인 컴포넌트 ─────────────────────────────────────────────
export function ClauzeAdEn() {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Audio
        src={staticFile("bgm.mp3")}
        startFrom={0}
        volume={0.35}
      />
      <Sequence from={0} durationInFrames={5 * fps}>
        <Scene1 />
      </Sequence>
      <Sequence from={5 * fps} durationInFrames={7 * fps}>
        <Scene2 />
      </Sequence>
      <Sequence from={12 * fps} durationInFrames={10 * fps}>
        <Scene3 />
      </Sequence>
      <Sequence from={22 * fps} durationInFrames={6 * fps}>
        <Scene4 />
      </Sequence>
      <Sequence from={28 * fps} durationInFrames={2 * fps}>
        <Scene5 />
      </Sequence>
    </AbsoluteFill>
  );
}