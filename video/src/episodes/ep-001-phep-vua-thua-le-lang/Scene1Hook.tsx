import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EP001_PALETTE, SubtitleItem } from "./palette";
import {
  BambooCluster,
  EditorialBackdrop,
  ImperialSeal,
  SubtitleBar,
  VillageGateSvg,
} from "./SharedElements";
import {
  ElderCharacter,
  MandarinCharacter,
  VillagerCharacter,
} from "./CharactersAndProps";

export const Scene1Hook: React.FC<{ subtitles: SubtitleItem[] }> = ({
  subtitles,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Mandarin marches smoothly in from left toward the village boundary
  const mandarinWalk = spring({
    frame: frame - 12,
    fps,
    config: { damping: 16, stiffness: 65 },
  });
  const mandarinX = interpolate(mandarinWalk, [0, 1], [-180, 210]);

  const villageEnter = spring({
    frame: frame - 16,
    fps,
    config: { damping: 18, stiffness: 80 },
  });

  const shieldPulse =
    t >= 8.4 ? 0.75 + 0.25 * Math.sin((t - 8.4) * 3.8) : 0.4;

  const titlePop = spring({
    frame: frame - Math.round(7.8 * fps),
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  return (
    <EditorialBackdrop sceneIndex={0}>
      {/* Bright sunlit Vietnamese countryside ground, golden meadow & village stone path */}
      <svg
        width="1920"
        height="1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id="dayGround1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D7C79E" />
            <stop offset="45%" stopColor="#C4B284" />
            <stop offset="100%" stopColor="#A99669" />
          </linearGradient>
        </defs>
        {/* Rolling warm sunlit grass & golden rice terraces */}
        <path
          d="M 0 735 Q 480 704 960 730 T 1920 722 L 1920 1080 L 0 1080 Z"
          fill="url(#dayGround1)"
        />
        {/* Sunlit ochre brick village road */}
        <path
          d="M 0 825 Q 520 772 1190 794 L 1190 868 Q 520 854 0 912 Z"
          fill="#E5D3B3"
          stroke="#C2AA80"
          strokeWidth="2"
        />
        {/* Crisp Bamboo-Green Boundary Line in front of the Village */}
        <line
          x1="780"
          y1="230"
          x2="780"
          y2="845"
          stroke={EP001_PALETTE.village}
          strokeWidth={t >= 8.4 ? 5 : 2.5}
          strokeDasharray="12 10"
          opacity={shieldPulse}
        />
      </svg>

      <BambooCluster side="left" opacity={0.48} />
      <BambooCluster side="right" opacity={0.92} />

      {/* Crisp Dark-Ink + Vermilion + Jade Hero Title Top-Center */}
      <div
        style={{
          position: "absolute",
          top: 78,
          left: 0,
          right: 0,
          textAlign: "center",
          opacity: titlePop,
          transform: `translateY(${interpolate(titlePop, [0, 1], [-22, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: EP001_PALETTE.fontDisplay,
            fontSize: 78,
            fontWeight: 800,
            letterSpacing: 1.5,
            textShadow: "0 4px 18px rgba(255, 250, 238, 0.85)",
          }}
        >
          <span style={{ color: EP001_PALETTE.imperial }}>PHÉP VUA</span>{" "}
          <span style={{ color: EP001_PALETTE.inkDark }}>THUA</span>{" "}
          <span style={{ color: EP001_PALETTE.village }}>LỆ LÀNG</span>
          <span style={{ color: EP001_PALETTE.gold }}>?</span>
        </div>
      </div>

      {/* LEFT SIDE: Refined Quan Triều Đình marching up with royal decree */}
      <div
        style={{
          position: "absolute",
          left: mandarinX,
          bottom: 185,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <MandarinCharacter scale={1.12} pose="scroll" />
        <div
          style={{
            marginTop: -6,
            padding: "7px 20px",
            borderRadius: 999,
            backgroundColor: EP001_PALETTE.imperial,
            color: "#FFFBF2",
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 1.4,
            boxShadow: "0 6px 16px rgba(194, 52, 38, 0.28)",
          }}
        >
          QUAN TRIỀU ĐÌNH
        </div>
      </div>

      {/* Halted Vermilion Imperial Seal at Boundary */}
      <div style={{ position: "absolute", left: 585, top: 270, zIndex: 5 }}>
        <ImperialSeal
          line1="PHÉP VUA"
          line2="CHIẾU CHỈ"
          triggerFrame={Math.round(8.4 * fps)}
          size={162}
          color={EP001_PALETTE.imperial}
          rotateDeg={-6}
        />
      </div>

      {/* RIGHT SIDE: Sunlit Village Gate */}
      <div
        style={{
          position: "absolute",
          right: 110,
          bottom: 200,
          opacity: villageEnter,
          transform: `translateX(${interpolate(villageEnter, [0, 1], [60, 0])}px)`,
        }}
      >
        <VillageGateSvg width={620} glowVillage={shieldPulse} />
      </div>

      {/* Village Elder holding Hương ước */}
      <div
        style={{
          position: "absolute",
          left: 830,
          bottom: 185,
          opacity: villageEnter,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <ElderCharacter scale={1.06} flip holding="scroll" />
        <div
          style={{
            marginTop: -6,
            padding: "7px 20px",
            borderRadius: 999,
            backgroundColor: EP001_PALETTE.village,
            color: "#FFFBF2",
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 1.4,
            boxShadow: "0 6px 16px rgba(46, 107, 75, 0.28)",
          }}
        >
          HƯƠNG ƯỚC LÀNG
        </div>
      </div>

      {/* Farmer beside Village Gate */}
      <div
        style={{
          position: "absolute",
          right: 95,
          bottom: 198,
          opacity: villageEnter * 0.96,
        }}
      >
        <VillagerCharacter variant="farmer" scale={0.86} flip />
      </div>

      <SubtitleBar subtitles={subtitles} />
    </EditorialBackdrop>
  );
};
