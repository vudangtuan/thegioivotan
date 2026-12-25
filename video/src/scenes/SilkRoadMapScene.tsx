import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { evolvePath } from "@remotion/paths";
import { CaptionBar } from "../components/CaptionBar";
import { DustParticles } from "../components/DustParticles";
import { THEME } from "../theme";

type SilkRoadMapSceneProps = {
  caption: string;
  leadInSec: number;
  audioDurationSec: number;
};

// Smooth curved Silk Road route across the stylized antique parchment map
const ROUTE_PATH =
  "M 1420 415 C 1270 345, 1140 305, 985 345 C 835 385, 710 300, 565 330 C 445 355, 360 315, 255 295";

const MILESTONES = [
  { name: "Trường An", sub: "Khởi nguồn (Đông)", x: 1420, y: 415, trigger: 0.08, labelPos: "above-right" as const },
  { name: "Đôn Hoàng", sub: "Cửa ngõ sa mạc", x: 1150, y: 328, trigger: 0.34, labelPos: "below" as const },
  { name: "Samarkand", sub: "Trái tim Tơ Lụa", x: 770, y: 338, trigger: 0.62, labelPos: "above" as const },
  { name: "La Mã / Tây", sub: "Điểm giao văn minh", x: 255, y: 295, trigger: 0.88, labelPos: "below" as const },
];

const CamelSilhouette: React.FC<{ x: number; y: number; scale: number; phase: number; t: number }> = ({
  x,
  y,
  scale,
  phase,
  t,
}) => {
  const bob = Math.sin(t * 5.2 + phase) * 2.8;
  const tilt = Math.sin(t * 5.2 + phase + 0.6) * 1.4;
  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${scale}) rotate(${tilt})`}>
      {/* Stylized clean 2D silhouette of camel + merchant */}
      <path
        d="M -38 14 C -36 -4, -22 -14, -12 -14 C -4 -14, -2 -26, 8 -26 C 18 -26, 22 -12, 30 -10 C 37 -8, 43 -18, 48 -24 C 52 -28, 60 -28, 63 -23 C 66 -19, 60 -14, 54 -14 C 48 -14, 44 -4, 38 6 C 36 12, 34 22, 34 36 L 26 36 L 24 18 L 12 18 L 10 36 L 2 36 L 0 18 L -14 18 L -18 36 L -26 36 L -24 18 L -34 36 L -42 36 Z"
        fill="#160F09"
      />
      {/* Rider cloak & turban */}
      <path
        d="M -4 -14 C -4 -30, 2 -40, 9 -40 C 15 -40, 20 -30, 18 -14 Z"
        fill="#1E140C"
      />
      <circle cx="8" cy="-45" r="6.5" fill="#160F09" />
      {/* Warm golden rim-light accent along back */}
      <path
        d="M -22 -13 C -12 -15, -4 -26, 8 -26 C 17 -26, 22 -13, 30 -11"
        fill="none"
        stroke={THEME.gold}
        strokeWidth="1.6"
        opacity="0.55"
      />
    </g>
  );
};

export const SilkRoadMapScene: React.FC<SilkRoadMapSceneProps> = ({
  caption,
  leadInSec,
  audioDurationSec,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  // Smooth cinematic camera push + gentle horizontal pan
  const cameraScale = interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
    extrapolateRight: "clamp",
  });
  const bgParallaxX = interpolate(frame, [0, durationInFrames], [0, -34], {
    extrapolateRight: "clamp",
  });
  const midParallaxX = interpolate(frame, [0, durationInFrames], [0, -64], {
    extrapolateRight: "clamp",
  });
  const fgParallaxX = interpolate(frame, [0, durationInFrames], [0, -110], {
    extrapolateRight: "clamp",
  });

  // Parchment map card spring reveal
  const cardSpring = spring({
    frame: frame - Math.round(0.2 * fps),
    fps,
    config: { damping: 18, stiffness: 90, mass: 0.95 },
  });

  // Route drawing synced across narration
  const routeStart = Math.round((leadInSec + 0.4) * fps);
  const routeEnd = Math.round((leadInSec + audioDurationSec - 0.5) * fps);
  const routeProgress = interpolate(frame, [routeStart, routeEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const evolved = evolvePath(routeProgress, ROUTE_PATH);

  // Caravan walking smoothly from right to left across foreground ridge in full view
  const caravanX = interpolate(frame, [0, durationInFrames], [1500, 480], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgDark, overflow: "hidden" }}>
      {/* Multi-layer 2D illustrated desert dusk landscape */}
      <AbsoluteFill style={{ transform: `scale(${cameraScale})` }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <defs>
            <linearGradient id="desert-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#121420" />
              <stop offset="38%" stopColor="#2E2118" />
              <stop offset="72%" stopColor="#6D4322" />
              <stop offset="100%" stopColor="#B06F32" />
            </linearGradient>
            <radialGradient id="setting-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF0B8" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#F0B14B" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#B06F32" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="dune-far" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5C3A1E" />
              <stop offset="100%" stopColor="#352112" />
            </linearGradient>
            <linearGradient id="dune-mid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3F2715" />
              <stop offset="100%" stopColor="#21140B" />
            </linearGradient>
            <linearGradient id="dune-fg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B120B" />
              <stop offset="100%" stopColor="#0C0805" />
            </linearGradient>
          </defs>

          {/* Sky */}
          <rect width="1920" height="1080" fill="url(#desert-sky)" />

          {/* Twinkling desert stars */}
          {[
            [180, 95], [410, 62], [690, 110], [920, 74], [1180, 88],
            [1440, 58], [1690, 120], [310, 175], [1560, 165], [820, 145],
          ].map(([sx, sy], i) => (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={1.6 + (i % 3) * 0.7}
              fill={THEME.goldBright}
              opacity={0.35 + 0.45 * Math.sin(t * (1.5 + i * 0.3) + i)}
            />
          ))}

          {/* Glowing Sun prominently visible behind dunes & caravan */}
          <circle cx="960" cy="645" r="280" fill="url(#setting-sun)" />
          <circle cx="960" cy="645" r="76" fill="#FBE29D" opacity="0.88" />

          {/* Far mountain & dune layer (slow parallax) */}
          <g transform={`translate(${bgParallaxX}, 0)`}>
            <path
              d="M -120 715 Q 200 610 510 670 T 1120 650 T 1740 625 L 2140 700 L 2140 1080 L -120 1080 Z"
              fill="url(#dune-far)"
            />
          </g>

          {/* Midground desert dunes */}
          <g transform={`translate(${midParallaxX}, 0)`}>
            <path
              d="M -120 755 Q 320 675 740 735 T 1560 705 T 2180 755 L 2180 1080 L -120 1080 Z"
              fill="url(#dune-mid)"
            />
          </g>

          {/* Foreground ridge + animated Silk Road Caravan clearly above caption bar */}
          <g transform={`translate(${fgParallaxX}, 0)`}>
            <CamelSilhouette x={caravanX} y={760} scale={1.16} phase={0} t={t} />
            <CamelSilhouette x={caravanX + 142} y={768} scale={1.06} phase={1.3} t={t} />
            <CamelSilhouette x={caravanX + 272} y={774} scale={0.98} phase={2.5} t={t} />
            <path
              d="M -160 808 Q 420 755 960 796 T 2220 778 L 2220 1080 L -160 1080 Z"
              fill="url(#dune-fg)"
            />
          </g>
        </svg>
      </AbsoluteFill>

      {/* Editorial 2D Animated Historical Map Card */}
      <div
        style={{
          position: "absolute",
          top: 66,
          left: 110,
          right: 110,
          height: 505,
          opacity: cardSpring,
          transform: `translateY(${interpolate(cardSpring, [0, 1], [34, 0])}px) scale(${interpolate(cardSpring, [0, 1], [0.96, 1])})`,
        }}
      >
        <svg width="1700" height="505" viewBox="0 0 1700 505">
          <defs>
            <linearGradient id="map-panel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(26, 19, 13, 0.84)" />
              <stop offset="100%" stopColor="rgba(16, 12, 8, 0.90)" />
            </linearGradient>
            <linearGradient id="route-grad" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor={THEME.goldBright} />
              <stop offset="50%" stopColor={THEME.gold} />
              <stop offset="100%" stopColor="#F08A4B" />
            </linearGradient>
          </defs>

          {/* Map panel frame */}
          <rect
            x="4"
            y="4"
            width="1692"
            height="497"
            rx="22"
            fill="url(#map-panel)"
            stroke="rgba(224, 174, 79, 0.45)"
            strokeWidth="2"
          />
          <rect
            x="16"
            y="16"
            width="1668"
            height="473"
            rx="14"
            fill="none"
            stroke="rgba(224, 174, 79, 0.16)"
            strokeWidth="1.2"
          />

          {/* Subtle historical longitude/latitude grid */}
          {[280, 560, 840, 1120, 1400].map((gx) => (
            <line
              key={gx}
              x1={gx}
              y1="24"
              x2={gx}
              y2="481"
              stroke={THEME.gold}
              strokeOpacity="0.08"
              strokeDasharray="6 8"
            />
          ))}
          {[150, 275, 400].map((gy) => (
            <line
              key={gy}
              x1="24"
              y1={gy}
              x2="1676"
              y2={gy}
              stroke={THEME.gold}
              strokeOpacity="0.08"
              strokeDasharray="6 8"
            />
          ))}

          {/* Stylized minimalist continent land contours (editorial 2D map) */}
          <path
            d="M 110 235 C 210 175, 360 180, 490 215 C 620 250, 740 195, 895 210 C 1070 225, 1260 175, 1465 230 C 1550 252, 1595 330, 1555 410 C 1480 460, 1340 468, 1190 442 C 1020 412, 875 452, 705 430 C 535 408, 395 448, 210 414 C 125 398, 78 308, 110 235 Z"
            fill="rgba(224, 174, 79, 0.08)"
            stroke="rgba(224, 174, 79, 0.25)"
            strokeWidth="1.8"
          />

          {/* Top header inside map */}
          <text
            x="56"
            y="68"
            fill={THEME.gold}
            fontFamily={THEME.fontBody}
            fontSize="18"
            fontWeight="700"
            letterSpacing="4"
          >
            THẾ KỶ II TCN — CON ĐƯỜNG TƠ LỤA
          </text>
          <text
            x="56"
            y="116"
            fill={THEME.textLight}
            fontFamily={THEME.fontDisplay}
            fontSize="44"
            fontWeight="700"
          >
            Hành Trình Nối Liền Đông &amp; Tây
          </text>

          {/* Animated Compass Rose in top-right of map */}
          <g transform={`translate(1585, 88) rotate(${t * 10})`} opacity="0.65">
            <circle r="38" fill="none" stroke={THEME.gold} strokeWidth="1.4" />
            <polygon points="0,-34 7,-7 34,0 7,7 0,34 -7,7 -34,0 -7,-7" fill={THEME.gold} opacity="0.85" />
            <circle r="5" fill={THEME.bgDark} />
          </g>

          {/* Ghost dashed route preview */}
          <path
            d={ROUTE_PATH}
            fill="none"
            stroke="rgba(242, 228, 200, 0.16)"
            strokeWidth="4"
            strokeDasharray="10 12"
            strokeLinecap="round"
          />

          {/* Smooth animated golden Silk Road route using @remotion/paths */}
          <path
            d={ROUTE_PATH}
            fill="none"
            stroke="url(#route-grad)"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeDasharray={evolved.strokeDasharray}
            strokeDashoffset={evolved.strokeDashoffset}
            filter="drop-shadow(0 0 10px rgba(247, 218, 140, 0.6))"
          />

          {/* Milestone pins popping in smoothly as route reaches each city */}
          {MILESTONES.map((m, idx) => {
            const reachedFrame = Math.round(
              interpolate(m.trigger, [0, 1], [routeStart, routeEnd])
            );
            const pop = spring({
              frame: frame - reachedFrame,
              fps,
              config: { damping: 14, stiffness: 150, mass: 0.6 },
            });
            const pulseR = 14 + 12 * ((t * 0.9 + idx * 0.25) % 1);
            const pulseOp = 0.65 * (1 - ((t * 0.9 + idx * 0.25) % 1));
            const isAbove = m.labelPos === "above" || m.labelPos === "above-right";
            const dx = m.labelPos === "above-right" ? 38 : 0;
            const dy = isAbove ? -44 : 36;

            return (
              <g key={m.name} transform={`translate(${m.x}, ${m.y})`} opacity={pop}>
                <circle r={pulseR} fill="none" stroke={THEME.goldBright} strokeWidth="2" opacity={pulseOp * pop} />
                <circle
                  r={11 * pop}
                  fill={THEME.crimson}
                  stroke={THEME.goldBright}
                  strokeWidth="3.2"
                />
                <g transform={`translate(${dx}, ${dy})`}>
                  <text
                    textAnchor="middle"
                    y={isAbove ? -18 : 10}
                    fill={THEME.textLight}
                    fontFamily={THEME.fontDisplay}
                    fontSize="26"
                    fontWeight="700"
                  >
                    {m.name}
                  </text>
                  <text
                    textAnchor="middle"
                    y={isAbove ? 4 : 34}
                    fill={THEME.parchmentMuted}
                    fontFamily={THEME.fontBody}
                    fontSize="17"
                    fontWeight="600"
                  >
                    {m.sub}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Subtle top-right channel watermark */}
      <div
        style={{
          position: "absolute",
          top: 24,
          right: 32,
          display: "flex",
          alignItems: "center",
          gap: 10,
          opacity: 0.72,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            overflow: "hidden",
            border: `1.5px solid ${THEME.gold}`,
            backgroundColor: "#000",
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{ width: "112%", height: "112%", transform: "translate(-5.4%, -5.4%)" }}
          />
        </div>
        <span
          style={{
            fontFamily: THEME.fontDisplay,
            fontSize: 18,
            fontWeight: 700,
            color: THEME.goldBright,
            letterSpacing: "0.06em",
          }}
        >
          THỜI GIAN VÔ TẬN
        </span>
      </div>

      <DustParticles count={28} seed={21} opacity={0.55} />
      <CaptionBar text={caption} startSec={leadInSec} durationSec={audioDurationSec} />
    </AbsoluteFill>
  );
};
