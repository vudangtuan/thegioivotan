import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";

type DustParticlesProps = {
  count?: number;
  seed?: number;
  opacity?: number;
};

const seeded = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export const DustParticles: React.FC<DustParticlesProps> = ({
  count = 36,
  seed = 1,
  opacity = 0.65,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  const particles = React.useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const k = i + seed * 100;
      const depth = 0.35 + seeded(k + 1) * 0.9;
      return {
        x0: seeded(k + 2) * width,
        y0: seeded(k + 3) * height,
        r: (1.2 + seeded(k + 4) * 3.0) * depth,
        vx: (8 + seeded(k + 5) * 18) * depth,
        vy: (-10 - seeded(k + 6) * 20) * depth,
        phase: seeded(k + 7) * Math.PI * 2,
        twinkleSpeed: 1.2 + seeded(k + 8) * 2.4,
        alpha: (0.25 + seeded(k + 9) * 0.55) * opacity,
      };
    });
  }, [count, seed, opacity, width, height]);

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <radialGradient id={`dust-glow-${seed}`}>
            <stop offset="0%" stopColor={THEME.goldBright} stopOpacity="1" />
            <stop offset="55%" stopColor={THEME.gold} stopOpacity="0.45" />
            <stop offset="100%" stopColor={THEME.gold} stopOpacity="0" />
          </radialGradient>
        </defs>
        {particles.map((p, idx) => {
          const x = ((p.x0 + t * p.vx + Math.sin(t * 0.8 + p.phase) * 18) % (width + 40) + (width + 40)) % (width + 40) - 20;
          const y = ((p.y0 + t * p.vy) % (height + 40) + (height + 40)) % (height + 40) - 20;
          const flicker = 0.55 + 0.45 * Math.sin(t * p.twinkleSpeed + p.phase);
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={p.r * 2.2}
              fill={`url(#dust-glow-${seed})`}
              opacity={p.alpha * flicker}
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
