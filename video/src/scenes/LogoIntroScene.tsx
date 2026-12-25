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
import { DustParticles } from "../components/DustParticles";
import { THEME } from "../theme";

export const LogoIntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const logoSpring = spring({
    frame: frame - Math.round(0.15 * fps),
    fps,
    config: { damping: 16, stiffness: 95, mass: 0.9 },
  });

  const titleSpring = spring({
    frame: frame - Math.round(0.55 * fps),
    fps,
    config: { damping: 18, stiffness: 110, mass: 0.8 },
  });

  const subSpring = spring({
    frame: frame - Math.round(0.95 * fps),
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.8 },
  });

  const lineProgress = interpolate(
    frame,
    [Math.round(0.45 * fps), Math.round(1.35 * fps)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const slowZoom = interpolate(frame, [0, durationInFrames], [1.0, 1.055], {
    extrapolateRight: "clamp",
  });

  const outerRingDeg = t * 8;
  const innerRingDeg = -t * 14;
  const glowPulse = 0.65 + 0.2 * Math.sin(t * 2.4);

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 44%, #2B1F13 0%, #150F09 52%, ${THEME.bgDark} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle animated geometric astrolabe & compass rings */}
      <AbsoluteFill
        style={{
          transform: `scale(${slowZoom})`,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0 }}
        >
          <defs>
            <radialGradient id="intro-aura" cx="50%" cy="42%" r="36%">
              <stop offset="0%" stopColor={THEME.goldBright} stopOpacity="0.28" />
              <stop offset="50%" stopColor={THEME.bronze} stopOpacity="0.10" />
              <stop offset="100%" stopColor={THEME.bgDark} stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1920" height="1080" fill="url(#intro-aura)" opacity={glowPulse} />

          {/* Outer astrolabe ring */}
          <g transform={`translate(960, 410) rotate(${outerRingDeg})`} opacity={0.34 * logoSpring}>
            <circle
              r="300"
              fill="none"
              stroke={THEME.gold}
              strokeWidth="1.4"
              strokeDasharray="10 14"
            />
            <circle r="335" fill="none" stroke={THEME.bronze} strokeWidth="1" opacity="0.6" />
            {Array.from({ length: 24 }, (_, i) => {
              const angle = (i * 360) / 24;
              const isMajor = i % 6 === 0;
              return (
                <line
                  key={i}
                  x1="0"
                  y1={isMajor ? -335 : -322}
                  x2="0"
                  y2="-302"
                  stroke={isMajor ? THEME.goldBright : THEME.bronze}
                  strokeWidth={isMajor ? 2.4 : 1.2}
                  transform={`rotate(${angle})`}
                />
              );
            })}
          </g>

          {/* Inner counter-rotating ring */}
          <g transform={`translate(960, 410) rotate(${innerRingDeg})`} opacity={0.48 * logoSpring}>
            <circle
              r="242"
              fill="none"
              stroke={THEME.goldBright}
              strokeWidth="1.5"
              strokeDasharray="40 16 6 16"
            />
            {[0, 90, 180, 270].map((deg) => (
              <polygon
                key={deg}
                points="0,-254 7,-238 -7,-238"
                fill={THEME.goldBright}
                transform={`rotate(${deg})`}
              />
            ))}
          </g>
        </svg>

        {/* Circular Masked Channel Medallion Logo */}
        <div
          style={{
            position: "absolute",
            top: 410 - 185,
            left: 960 - 185,
            width: 370,
            height: 370,
            borderRadius: "50%",
            overflow: "hidden",
            transform: `scale(${interpolate(logoSpring, [0, 1], [0.72, 1])})`,
            opacity: logoSpring,
            boxShadow: `0 0 0 3px ${THEME.gold}, 0 0 60px rgba(224, 174, 79, 0.36), 0 24px 55px rgba(0, 0, 0, 0.75)`,
            backgroundColor: "#000",
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{
              width: "112%",
              height: "112%",
              objectFit: "cover",
              transform: "translate(-5.4%, -5.4%)",
            }}
          />
        </div>

        {/* Title & Ornate Golden Divider */}
        <div
          style={{
            position: "absolute",
            top: 642,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontFamily: THEME.fontDisplay,
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: `${interpolate(titleSpring, [0, 1], [0.22, 0.08])}em`,
              background: `linear-gradient(180deg, #FFF2CC 0%, ${THEME.goldBright} 45%, ${THEME.gold} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 6px 20px rgba(0,0,0,0.75))",
              opacity: titleSpring,
              transform: `translateY(${interpolate(titleSpring, [0, 1], [28, 0])}px)`,
            }}
          >
            THỜI GIAN VÔ TẬN
          </h1>

          {/* Smooth SVG divider line */}
          <svg width="680" height="28" viewBox="0 0 680 28" style={{ marginTop: 10 }}>
            <line
              x1={340 - 290 * lineProgress}
              y1="14"
              x2={340 + 290 * lineProgress}
              y2="14"
              stroke={THEME.gold}
              strokeWidth="2"
              opacity={0.85}
            />
            <polygon
              points="340,4 350,14 340,24 330,14"
              fill={THEME.goldBright}
              opacity={lineProgress}
            />
          </svg>

          <div
            style={{
              marginTop: 10,
              fontFamily: THEME.fontBody,
              fontSize: 25,
              fontWeight: 600,
              letterSpacing: "0.24em",
              color: THEME.parchmentMuted,
              textTransform: "uppercase",
              opacity: subSpring,
              transform: `translateY(${interpolate(subSpring, [0, 1], [16, 0])}px)`,
            }}
          >
            NHỮNG CÂU CHUYỆN KỲ LẠ NHẤT LỊCH SỬ NHÂN LOẠI
          </div>
        </div>
      </AbsoluteFill>

      <DustParticles count={42} seed={7} opacity={0.7} />
    </AbsoluteFill>
  );
};
