import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EP001_PALETTE, SubtitleItem } from "./palette";
import {
  BambooCluster,
  CommunalHouseSvg,
  EditorialBackdrop,
  SubtitleBar,
  VillageGateSvg,
} from "./SharedElements";
import {
  ElderCharacter,
  MandarinCharacter,
  VillagerCharacter,
} from "./CharactersAndProps";

export const Scene8Outro: React.FC<{ subtitles: SubtitleItem[] }> = ({
  subtitles,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const endplateIn = interpolate(t, [33.5, 34.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const summaryOut = 1 - endplateIn;

  const waveShift = t * 1.5;
  const ribbonRed = Array.from({ length: 32 }, (_, i) => {
    const x = (i / 31) * 1920;
    const y = 270 + Math.sin(i * 0.35 + waveShift) * 24;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  const ribbonGreen = Array.from({ length: 32 }, (_, i) => {
    const x = (i / 31) * 1920;
    const y = 270 + Math.cos(i * 0.35 + waveShift) * 24;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  const logoPop = spring({ frame: frame - Math.round(34.0 * fps), fps, config: { damping: 14, stiffness: 100 } });

  return (
    <EditorialBackdrop sceneIndex={7}>
      <BambooCluster side="left" opacity={0.6} />
      <BambooCluster side="right" opacity={0.6} />

      <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, opacity: 0.6, pointerEvents: "none" }}>
        <path d={ribbonRed} fill="none" stroke={EP001_PALETTE.imperial} strokeWidth="5" />
        <path d={ribbonGreen} fill="none" stroke={EP001_PALETTE.village} strokeWidth="5" />
      </svg>

      {summaryOut > 0.01 && (
        <div style={{ position: "absolute", inset: 0, opacity: summaryOut }}>
          <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
            <path d="M 0 745 Q 960 715 1920 745 L 1920 1080 L 0 1080 Z" fill="#D5C49E" />
          </svg>

          <div style={{ position: "absolute", top: 96, left: 140, right: 140, display: "flex", justifyContent: "space-around", gap: 24 }}>
            {[
              { label: "01 · Tối ưu quản trị", color: EP001_PALETTE.goldMuted, sec: 6.2 },
              { label: "02 · Pháo đài bản sắc", color: EP001_PALETTE.village, sec: 19.8 },
              { label: "03 · Dung hòa Tình & Lý", color: EP001_PALETTE.imperial, sec: 26.2 },
            ].map((pill, idx) => {
              const s = spring({ frame: frame - Math.round(pill.sec * fps), fps, config: { damping: 15, stiffness: 120 } });
              return (
                <div
                  key={idx}
                  style={{
                    padding: "14px 30px",
                    borderRadius: 999,
                    backgroundColor: EP001_PALETTE.bgCard,
                    border: `2.5px solid ${pill.color}`,
                    boxShadow: "0 10px 24px rgba(35,24,17,0.1)",
                    fontFamily: EP001_PALETTE.fontDisplay,
                    fontSize: 28,
                    fontWeight: 800,
                    color: pill.color,
                    opacity: s,
                    transform: `translateY(${interpolate(s, [0, 1], [24, 0])}px)`,
                  }}
                >
                  {pill.label}
                </div>
              );
            })}
          </div>

          <div style={{ position: "absolute", left: 320, bottom: 235 }}><CommunalHouseSvg width={520} /></div>
          <div style={{ position: "absolute", right: 260, bottom: 225 }}><VillageGateSvg width={460} glowVillage={0.65} /></div>

          <div style={{ position: "absolute", left: 550, bottom: 180 }}><MandarinCharacter scale={0.96} pose="scroll" /></div>
          <div style={{ position: "absolute", left: 855, bottom: 180 }}><ElderCharacter scale={0.98} flip holding="fan" /></div>
          <div style={{ position: "absolute", right: 550, bottom: 182 }}><VillagerCharacter variant="farmer" scale={0.9} flip /></div>
        </div>
      )}

      {endplateIn > 0.01 && (
        <div style={{ position: "absolute", top: 100, left: 120, right: 120, bottom: 175, opacity: endplateIn, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, textAlign: "center" }}>
          <div style={{ transform: `scale(${interpolate(logoPop, [0, 1], [0.7, 1])})`, opacity: logoPop }}>
            <Img
              src={staticFile("logo.png")}
              style={{
                width: 174,
                height: 174,
                borderRadius: "50%",
                border: `4px solid ${EP001_PALETTE.gold}`,
                boxShadow: "0 16px 40px rgba(35, 24, 17, 0.22)",
                objectFit: "cover",
              }}
            />
          </div>

          <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 68, fontWeight: 800, color: EP001_PALETTE.inkDark, letterSpacing: 3 }}>
            THỜI GIAN VÔ TẬN
          </div>

          <div style={{ padding: "14px 36px", borderRadius: 999, backgroundColor: EP001_PALETTE.imperial, color: "#FFFBF2", fontSize: 22, fontWeight: 800, letterSpacing: 1 }}>
            CHIA SẺ GÓC NHÌN CỦA BẠN BÊN DƯỚI
          </div>
        </div>
      )}

      <SubtitleBar subtitles={subtitles} />
    </EditorialBackdrop>
  );
};
