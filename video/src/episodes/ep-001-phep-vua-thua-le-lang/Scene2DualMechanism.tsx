import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EP001_PALETTE, SubtitleItem } from "./palette";
import {
  BambooCluster,
  CommunalHouseSvg,
  EditorialBackdrop,
  SubtitleBar,
} from "./SharedElements";
import {
  ElderCharacter,
  MandarinCharacter,
  VillagerCharacter,
} from "./CharactersAndProps";

export const Scene2DualMechanism: React.FC<{ subtitles: SubtitleItem[] }> = ({
  subtitles,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const phase2 = interpolate(t, [39.6, 41.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const phase1 = 1 - phase2;
  const tug = Math.sin(t * 2.6) * 18;

  const eras = [
    { year: "~4.000 NĂM", title: "Phùng Nguyên", color: EP001_PALETTE.village, reveal: 6.0 },
    { year: "THẾ KỶ VII", title: "Thời Bắc thuộc", color: EP001_PALETTE.gold, reveal: 21.8 },
    { year: "THẾ KỶ X", title: "Họ Khúc lập Xã", color: EP001_PALETTE.imperial, reveal: 31.0 },
  ];

  return (
    <EditorialBackdrop sceneIndex={1}>
      {phase1 > 0.01 && (
        <div
          style={{
            position: "absolute",
            top: 90,
            left: 72,
            right: 72,
            bottom: 168,
            opacity: phase1,
            display: "flex",
            gap: 28,
            alignItems: "stretch",
          }}
        >
          {eras.map((era, idx) => {
            const s = spring({
              frame: frame - Math.round(era.reveal * fps),
              fps,
              config: { damping: 15, stiffness: 110 },
            });
            const active = t >= era.reveal && (idx === 2 || t < eras[idx + 1].reveal);

            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  borderRadius: 22,
                  backgroundColor: active ? EP001_PALETTE.bgCard : "rgba(255, 251, 242, 0.72)",
                  border: `2.5px solid ${active ? era.color : EP001_PALETTE.borderSoft}`,
                  boxShadow: active ? "0 16px 36px rgba(35,24,17,0.14)" : "0 8px 18px rgba(35,24,17,0.06)",
                  overflow: "hidden",
                  position: "relative",
                  opacity: s,
                  transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "28px 20px 20px",
                }}
              >
                <div style={{ textAlign: "center", zIndex: 2 }}>
                  <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 38, fontWeight: 800, color: era.color }}>
                    {era.year}
                  </div>
                  <div style={{ marginTop: 4, fontSize: 24, fontWeight: 700, color: EP001_PALETTE.inkDark }}>
                    {era.title}
                  </div>
                </div>

                <div style={{ flex: 1, width: "100%", position: "relative", display: "flex", alignItems: "flex-end", justifyContent: "center", paddingBottom: 16 }}>
                  <svg width="540" height="460" viewBox="0 0 540 460" style={{ position: "absolute", bottom: 0 }}>
                    <path
                      d="M 0 385 Q 270 350 540 385 L 540 460 L 0 460 Z"
                      fill={idx === 0 ? "#B7CDA2" : idx === 1 ? "#D5C5A1" : "#DFC1A8"}
                    />
                    {idx === 0 && (
                      <g>
                        <circle cx="420" cy="95" r="46" fill="#F8D27A" opacity="0.45" />
                        <path d="M 110 220 L 210 140 L 310 220 Z" fill="#A66A38" stroke="#6E421F" strokeWidth="2" />
                        <rect x="145" y="220" width="130" height="72" fill="#D5B084" stroke="#7A5228" strokeWidth="2" />
                        <line x1="160" y1="292" x2="160" y2="375" stroke="#7A5228" strokeWidth="7" />
                        <line x1="260" y1="292" x2="260" y2="375" stroke="#7A5228" strokeWidth="7" />
                      </g>
                    )}
                    {idx === 1 && (
                      <g>
                        <path d="M 75 375 A 195 190 0 0 1 465 375" fill="rgba(46, 107, 75, 0.12)" stroke={EP001_PALETTE.village} strokeWidth="4" strokeDasharray="10 8" />
                        <text x="270" y="148" textAnchor="middle" fill={EP001_PALETTE.village} fontSize="20" fontWeight="800" letterSpacing="2">
                          PHÁO ĐÀI LŨY TRE
                        </text>
                      </g>
                    )}
                    {idx === 2 && (
                      <g>
                        <line x1="270" y1="90" x2="270" y2="375" stroke="#9A6414" strokeWidth="5" />
                        <path d="M 270 96 L 395 122 L 270 156 Z" fill={EP001_PALETTE.imperial} stroke="#F0C66B" strokeWidth="2" />
                        <text x="314" y="133" fill="#FFFBF2" fontSize="22" fontWeight="800">
                          XÃ
                        </text>
                      </g>
                    )}
                  </svg>

                  {idx === 0 && (
                    <div style={{ display: "flex", gap: 6, zIndex: 2 }}>
                      <VillagerCharacter variant="farmer" scale={0.74} />
                      <VillagerCharacter variant="woman" scale={0.72} flip />
                    </div>
                  )}
                  {idx === 1 && (
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 12, zIndex: 2 }}>
                      <ElderCharacter scale={0.72} holding="cane" />
                      <VillagerCharacter variant="patrol" scale={0.72} flip />
                    </div>
                  )}
                  {idx === 2 && (
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 16, zIndex: 2 }}>
                      <MandarinCharacter scale={0.7} pose="scroll" />
                      <ElderCharacter scale={0.7} flip holding="scroll" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {phase2 > 0.01 && (
        <div style={{ position: "absolute", inset: 0, opacity: phase2 }}>
          <BambooCluster side="right" opacity={0.55} />

          <div style={{ position: "absolute", top: 82, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 60, fontWeight: 800, color: EP001_PALETTE.inkDark }}>
              CƠ CHẾ QUẢN LÝ KÉP
            </div>
          </div>

          <svg width="1920" height="1080" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            <circle cx="430" cy="540" r="240" fill={EP001_PALETTE.imperialSoft} />
            <circle cx="1490" cy="540" r="240" fill={EP001_PALETTE.villageSoft} />
            <path d="M 0 755 L 1920 755 L 1920 1080 L 0 1080 Z" fill="#D5C49E" />
            <path
              d={`M 510 555 Q 960 ${515 + tug * 0.6} 1410 555`}
              fill="none"
              stroke={EP001_PALETTE.gold}
              strokeWidth="8"
              strokeDasharray="16 10"
            />
            <circle cx={960 + tug} cy={537} r="18" fill={EP001_PALETTE.goldBright} stroke={EP001_PALETTE.inkDark} strokeWidth="3.5" />
          </svg>

          <div style={{ position: "absolute", left: "50%", bottom: 245, transform: `translateX(calc(-50% + ${tug * 0.4}px))` }}>
            <CommunalHouseSvg width={440} />
          </div>

          <div style={{ position: "absolute", left: 280 + tug * 0.45, bottom: 200, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <MandarinCharacter scale={1.12} pose="pointing" />
            <div style={{ padding: "8px 24px", borderRadius: 999, backgroundColor: EP001_PALETTE.imperial, color: "#FFFBF2", fontSize: 19, fontWeight: 800 }}>
              HÀNH CHÍNH NHÀ NƯỚC
            </div>
          </div>

          <div style={{ position: "absolute", right: 280 - tug * 0.45, bottom: 200, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <ElderCharacter scale={1.12} flip holding="scroll" />
            <div style={{ padding: "8px 24px", borderRadius: 999, backgroundColor: EP001_PALETTE.village, color: "#FFFBF2", fontSize: 19, fontWeight: 800 }}>
              TỰ TRỊ LÀNG XÃ
            </div>
          </div>
        </div>
      )}

      <SubtitleBar subtitles={subtitles} />
    </EditorialBackdrop>
  );
};
