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
import { CaptionBar } from "../components/CaptionBar";
import { DustParticles } from "../components/DustParticles";
import { THEME } from "../theme";

type TimelineOutroSceneProps = {
  caption: string;
  leadInSec: number;
  audioDurationSec: number;
};

const ERAS = [
  { year: "200 TCN", label: "Kỷ Nguyên Cổ Đại", x: 300 },
  { year: "1010", label: "Kinh Đô Thăng Long", x: 680 },
  { year: "1453", label: "Bước Ngoặt Thế Giới", x: 1060 },
  { year: "1789", label: "Hào Khí Lịch Sử", x: 1440 },
  { year: "∞", label: "Thời Gian Vô Tận", x: 1740 },
];

export const TimelineOutroScene: React.FC<TimelineOutroSceneProps> = ({
  caption,
  leadInSec,
  audioDurationSec,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  // Timeline smoothly glides across first ~60% of scene, then brand lockup rises cleanly
  const timelineProgress = interpolate(
    frame,
    [Math.round(0.25 * fps), Math.round((leadInSec + audioDurationSec * 0.72) * fps)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const trackShift = interpolate(timelineProgress, [0, 1], [120, -140]);

  const lockupStart = Math.round((leadInSec + audioDurationSec * 0.48) * fps);
  const lockupSpring = spring({
    frame: frame - lockupStart,
    fps,
    config: { damping: 16, stiffness: 105, mass: 0.9 },
  });

  const ctaSpring = spring({
    frame: frame - (lockupStart + Math.round(0.45 * fps)),
    fps,
    config: { damping: 18, stiffness: 120, mass: 0.8 },
  });

  const bgZoom = interpolate(frame, [0, durationInFrames], [1.0, 1.05], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 38%, #291D12 0%, #140E09 55%, ${THEME.bgDark} 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Background subtle radial sunburst lines */}
      <AbsoluteFill style={{ transform: `scale(${bgZoom})` }}>
        <svg width="1920" height="1080" viewBox="0 0 1920 1080">
          <g transform={`translate(960, 460) rotate(${t * 4})`} opacity="0.14">
            {Array.from({ length: 18 }, (_, i) => (
              <line
                key={i}
                x1="0"
                y1="0"
                x2="0"
                y2="-1100"
                stroke={THEME.gold}
                strokeWidth="1.5"
                transform={`rotate(${(i * 360) / 18})`}
              />
            ))}
          </g>

          {/* Animated Historical Timeline Ribbon in upper half */}
          <g transform={`translate(${trackShift}, 0)`}>
            {/* Base rail */}
            <line
              x1="120"
              y1="270"
              x2="1840"
              y2="270"
              stroke="rgba(224, 174, 79, 0.24)"
              strokeWidth="4"
            />
            {/* Glowing active progress bar */}
            <line
              x1="120"
              y1="270"
              x2={120 + 1720 * timelineProgress}
              y2="270"
              stroke={THEME.goldBright}
              strokeWidth="5"
              filter="drop-shadow(0 0 10px rgba(247, 218, 140, 0.6))"
            />

            {/* Ruler tick marks */}
            {Array.from({ length: 44 }, (_, i) => {
              const tx = 140 + i * 38;
              const tall = i % 4 === 0;
              return (
                <line
                  key={i}
                  x1={tx}
                  y1={270 - (tall ? 14 : 7)}
                  x2={tx}
                  y2={270 + (tall ? 14 : 7)}
                  stroke={THEME.gold}
                  strokeOpacity={tall ? 0.45 : 0.2}
                  strokeWidth={tall ? 2 : 1}
                />
              );
            })}

            {/* Era Milestone Nodes */}
            {ERAS.map((era, idx) => {
              const trigger = (era.x - 120) / 1720;
              const triggerFrame = Math.round(
                interpolate(trigger, [0, 1], [Math.round(0.25 * fps), Math.round((leadInSec + audioDurationSec * 0.72) * fps)])
              );
              const pop = spring({
                frame: frame - triggerFrame,
                fps,
                config: { damping: 14, stiffness: 145, mass: 0.65 },
              });
              const isLast = idx === ERAS.length - 1;

              return (
                <g key={era.year} transform={`translate(${era.x}, 270)`} opacity={pop}>
                  <circle
                    r={(isLast ? 18 : 13) * pop}
                    fill={isLast ? THEME.goldBright : THEME.bgMid}
                    stroke={THEME.goldBright}
                    strokeWidth="3.5"
                  />
                  <text
                    y="-38"
                    textAnchor="middle"
                    fill={THEME.goldBright}
                    fontFamily={THEME.fontDisplay}
                    fontSize={isLast ? "42" : "30"}
                    fontWeight="800"
                  >
                    {era.year}
                  </text>
                  <text
                    y="54"
                    textAnchor="middle"
                    fill={THEME.textLight}
                    fontFamily={THEME.fontBody}
                    fontSize="21"
                    fontWeight="600"
                  >
                    {era.label}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </AbsoluteFill>

      {/* Smooth Closing Channel Brand Lockup */}
      <div
        style={{
          position: "absolute",
          top: 410,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: lockupSpring,
          transform: `translateY(${interpolate(lockupSpring, [0, 1], [36, 0])}px) scale(${interpolate(lockupSpring, [0, 1], [0.92, 1])})`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 32,
            background: "rgba(18, 13, 9, 0.78)",
            border: `1.5px solid rgba(224, 174, 79, 0.48)`,
            borderRadius: 999,
            padding: "18px 48px 18px 22px",
            boxShadow: "0 22px 60px rgba(0,0,0,0.65)",
          }}
        >
          <div
            style={{
              width: 132,
              height: 132,
              borderRadius: "50%",
              overflow: "hidden",
              border: `3px solid ${THEME.gold}`,
              boxShadow: "0 0 30px rgba(224, 174, 79, 0.35)",
              backgroundColor: "#000",
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile("logo.png")}
              style={{
                width: "112%",
                height: "112%",
                transform: "translate(-5.4%, -5.4%)",
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div
              style={{
                fontFamily: THEME.fontDisplay,
                fontSize: 58,
                fontWeight: 800,
                letterSpacing: "0.06em",
                background: `linear-gradient(180deg, #FFF2CC 0%, ${THEME.goldBright} 48%, ${THEME.gold} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              THỜI GIAN VÔ TẬN
            </div>
            <div
              style={{
                fontFamily: THEME.fontBody,
                fontSize: 22,
                fontWeight: 600,
                color: THEME.parchmentMuted,
                letterSpacing: "0.14em",
              }}
            >
              HOẠT HÌNH 2D LỊCH SỬ • GIỌNG ĐỌC HẢI ĐĂNG
            </div>
          </div>
        </div>

        {/* Smooth CTA Pill */}
        <div
          style={{
            marginTop: 32,
            padding: "14px 36px",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${THEME.crimson} 0%, #D95A3A 100%)`,
            border: `1.5px solid ${THEME.goldBright}`,
            boxShadow: "0 10px 30px rgba(196, 69, 54, 0.45)",
            fontFamily: THEME.fontBody,
            fontSize: 24,
            fontWeight: 700,
            color: "#FFF",
            letterSpacing: "0.08em",
            opacity: ctaSpring,
            transform: `scale(${interpolate(ctaSpring, [0, 1], [0.88, 1])})`,
          }}
        >
          ĐĂNG KÝ KÊNH • ĐÓN XEM TẬP MỚI HÀNG TUẦN
        </div>
      </div>

      <DustParticles count={34} seed={42} opacity={0.6} />
      <CaptionBar text={caption} startSec={leadInSec} durationSec={audioDurationSec} />
    </AbsoluteFill>
  );
};
