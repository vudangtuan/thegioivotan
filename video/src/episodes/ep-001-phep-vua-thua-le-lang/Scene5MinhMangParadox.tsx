import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EP001_PALETTE, SubtitleItem } from "./palette";
import { EditorialBackdrop, SubtitleBar } from "./SharedElements";
import {
  ElderCharacter,
  MandarinCharacter,
  NotableCharacter,
  VillageChiefCharacter,
  VillagerCharacter,
} from "./CharactersAndProps";

export const Scene5MinhMangParadox: React.FC<{ subtitles: SubtitleItem[] }> = ({
  subtitles,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const p1 = interpolate(t, [27.4, 28.6], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2 = interpolate(t, [28.3, 29.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const fleeX = interpolate(t, [17.0, 28.0], [0, 140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const notableGrow = spring({ frame: frame - Math.round(16.8 * fps), fps, config: { damping: 14, stiffness: 70 } });
  const isStressed = t >= 52.5;
  const squeeze = isStressed ? Math.sin((t - 52.5) * 3.0) * 14 : 0;

  return (
    <EditorialBackdrop sceneIndex={4}>
      {p1 > 0.01 && (
        <div style={{ position: "absolute", inset: 0, opacity: p1 }}>
          <div style={{ position: "absolute", top: 82, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 54, fontWeight: 800, color: EP001_PALETTE.imperial }}>
              1732 – 1735 · BỎ KHẢO KHÓA XÃ TRƯỞNG
            </div>
          </div>

          <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
            <path d="M 0 760 L 1920 760 L 1920 1080 L 0 1080 Z" fill="#CFC09B" />
            <path d="M 160 280 L 480 310 L 760 480 L 980 610" fill="none" stroke={EP001_PALETTE.imperial} strokeWidth="6" strokeDasharray="14 10" opacity="0.55" />
            <ellipse cx="640" cy="765" rx="340" ry="38" fill="rgba(48,34,22,0.22)" />
          </svg>

          <div
            style={{
              position: "absolute",
              left: 410,
              bottom: 195,
              transform: `scale(${interpolate(notableGrow, [0, 1], [0.85, 1.28])})`,
              transformOrigin: "bottom center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <NotableCharacter scale={1.12} />
            <div style={{ padding: "8px 24px", borderRadius: 999, backgroundColor: EP001_PALETTE.inkDark, color: EP001_PALETTE.goldBright, fontSize: 18, fontWeight: 800 }}>
              CƯỜNG HÀO LŨNG ĐOẠN
            </div>
          </div>

          <div style={{ position: "absolute", left: 1080 + fleeX, bottom: 205, display: "flex", gap: 36, alignItems: "flex-end" }}>
            <VillagerCharacter variant="migrant" scale={0.92} />
            <VillagerCharacter variant="woman" scale={0.86} />
          </div>
          <div style={{ position: "absolute", left: 1130 + fleeX, bottom: 175, padding: "7px 20px", borderRadius: 999, backgroundColor: EP001_PALETTE.imperial, color: "#FFFBF2", fontSize: 17, fontWeight: 800 }}>
            Nông dân phiêu tán →
          </div>
        </div>
      )}

      {p2 > 0.01 && (
        <div style={{ position: "absolute", inset: 0, opacity: p2 }}>
          <div style={{ position: "absolute", top: 76, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 54, fontWeight: 800, color: EP001_PALETTE.inkDark }}>
              1828 · LÝ TRƯỞNG BỊ KẸP GIỮA HAI ĐẦU
            </div>
            <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 18 }}>
              <span style={{ padding: "7px 20px", borderRadius: 999, backgroundColor: EP001_PALETTE.bgCard, border: `1.5px solid ${EP001_PALETTE.gold}`, fontSize: 17, fontWeight: 700, color: EP001_PALETTE.inkDark }}>
                1 Lý trưởng / xã · +1–2 Phó lý
              </span>
              <span style={{ padding: "7px 20px", borderRadius: 999, backgroundColor: EP001_PALETTE.imperialSoft, border: `1.5px solid ${EP001_PALETTE.imperial}`, fontSize: 17, fontWeight: 800, color: EP001_PALETTE.imperial }}>
                KHÔNG THUỘC NGẠCH QUAN LẠI
              </span>
            </div>
          </div>

          <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
            <path d="M 0 765 L 1920 765 L 1920 1080 L 0 1080 Z" fill="#D5C49E" />

            <g opacity={interpolate(t, [48.5, 50.0], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <path d={`M ${560 + squeeze} 490 L ${775 + squeeze * 0.4} 490`} stroke={EP001_PALETTE.imperial} strokeWidth="8" strokeLinecap="round" />
              <polygon points={`${788 + squeeze * 0.4},490 ${758 + squeeze * 0.4},472 ${758 + squeeze * 0.4},508`} fill={EP001_PALETTE.imperial} />
              <text x="665" y="458" textAnchor="middle" fill={EP001_PALETTE.imperial} fontSize="22" fontWeight="800">ÉP THUẾ &amp; LÍNH</text>
            </g>

            <g opacity={interpolate(t, [58.5, 60.5], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}>
              <path d={`M ${1350 - squeeze} 490 L ${1145 - squeeze * 0.4} 490`} stroke={EP001_PALETTE.village} strokeWidth="8" strokeDasharray="12 8" strokeLinecap="round" />
              <polygon points={`${1132 - squeeze * 0.4},490 ${1162 - squeeze * 0.4},472 ${1162 - squeeze * 0.4},508`} fill={EP001_PALETTE.village} />
              <text x="1255" y="458" textAnchor="middle" fill={EP001_PALETTE.village} fontSize="22" fontWeight="800">CHI PHỐI QUYẾT SÁCH</text>
            </g>
          </svg>

          <div style={{ position: "absolute", left: 240 + squeeze * 0.5, bottom: 195, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <MandarinCharacter scale={1.15} pose="pointing" />
            <div style={{ padding: "8px 24px", borderRadius: 999, backgroundColor: EP001_PALETTE.imperial, color: "#FFFBF2", fontSize: 19, fontWeight: 800 }}>QUAN HUYỆN</div>
          </div>

          <div style={{ position: "absolute", left: "50%", bottom: 195, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <VillageChiefCharacter scale={1.14} stressed={isStressed} />
            <div style={{ padding: "8px 24px", borderRadius: 999, backgroundColor: EP001_PALETTE.gold, color: "#FFFBF2", fontSize: 20, fontWeight: 800 }}>LÝ TRƯỞNG (MỘC TRIỆN)</div>
          </div>

          <div style={{ position: "absolute", right: 165 + squeeze * 0.5, bottom: 195, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "flex-end" }}>
              <ElderCharacter scale={1.08} flip holding="fan" />
              <div style={{ marginLeft: -55 }}><ElderCharacter scale={1.0} flip holding="cane" /></div>
            </div>
            <div style={{ padding: "8px 24px", borderRadius: 999, backgroundColor: EP001_PALETTE.village, color: "#FFFBF2", fontSize: 19, fontWeight: 800 }}>HỘI ĐỒNG KỲ MỤC</div>
          </div>
        </div>
      )}

      <SubtitleBar subtitles={subtitles} />
    </EditorialBackdrop>
  );
};
