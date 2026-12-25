import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EP001_PALETTE, SubtitleItem } from "./palette";
import {
  CommunalHouseSvg,
  EditorialBackdrop,
  ImperialSeal,
  SubtitleBar,
} from "./SharedElements";
import {
  ElderCharacter,
  EmperorCharacter,
  MandarinCharacter,
  VillageChiefCharacter,
} from "./CharactersAndProps";

export const Scene4LeThanhTong: React.FC<{ subtitles: SubtitleItem[] }> = ({
  subtitles,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const p1 = interpolate(t, [32.5, 33.7], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2 = Math.min(
    interpolate(t, [33.4, 34.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(t, [57.2, 58.3], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  const p3 = interpolate(t, [57.9, 59.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const scaleAngle =
    t < 20
      ? Math.sin(t * 1.4) * 14
      : interpolate(t, [20, 24.5], [Math.sin(20 * 1.4) * 14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const scrollTransfer = spring({ frame: frame - Math.round(45.5 * fps), fps, config: { damping: 16, stiffness: 60 } });
  const splitProgress = spring({ frame: frame - Math.round(69.2 * fps), fps, config: { damping: 14, stiffness: 80 } });

  return (
    <EditorialBackdrop sceneIndex={3}>
      {p1 > 0.01 && (
        <div style={{ position: "absolute", inset: 0, opacity: p1 }}>
          <div style={{ position: "absolute", top: 82, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 28 }}>
            {[
              { yr: "1242 · Trần Thái Tông", sec: 5.0 },
              { yr: "1428 · Lê Thái Tổ", sec: 11.0 },
              { yr: "1464 · Lê Thánh Tông", sec: 20.0, gold: true },
            ].map((m, idx) => (
              <div
                key={idx}
                style={{
                  padding: "10px 26px",
                  borderRadius: 999,
                  backgroundColor: m.gold ? EP001_PALETTE.gold : EP001_PALETTE.bgCard,
                  border: `2px solid ${m.gold ? EP001_PALETTE.goldMuted : EP001_PALETTE.borderSoft}`,
                  fontSize: 22,
                  fontWeight: 800,
                  color: m.gold ? "#FFFBF2" : EP001_PALETTE.inkMid,
                  opacity: interpolate(t, [m.sec, m.sec + 0.8], [0.25, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                }}
              >
                {m.yr}
              </div>
            ))}
          </div>

          <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
            <path d="M 0 755 L 1920 755 L 1920 1080 L 0 1080 Z" fill="#D4C29A" />
            <g transform={`rotate(${scaleAngle} 960 320)`}>
              <rect x="330" y="312" width="1260" height="16" rx="8" fill={EP001_PALETTE.gold} />
              <circle cx="960" cy="320" r="24" fill={EP001_PALETTE.imperial} stroke="#F5D27A" strokeWidth="4" />

              <line x1="390" y1="328" x2="320" y2="550" stroke={EP001_PALETTE.goldMuted} strokeWidth="3.5" />
              <line x1="390" y1="328" x2="460" y2="550" stroke={EP001_PALETTE.goldMuted} strokeWidth="3.5" />
              <path d="M 240 550 Q 390 608 540 550 Z" fill={EP001_PALETTE.imperial} stroke="#F5D27A" strokeWidth="3" />
              <text x="390" y="532" textAnchor="middle" fill={EP001_PALETTE.imperial} fontSize="34" fontWeight="800" fontFamily={EP001_PALETTE.fontDisplay}>
                PHÉP VUA
              </text>

              <line x1="1530" y1="328" x2="1460" y2="550" stroke={EP001_PALETTE.goldMuted} strokeWidth="3.5" />
              <line x1="1530" y1="328" x2="1600" y2="550" stroke={EP001_PALETTE.goldMuted} strokeWidth="3.5" />
              <path d="M 1380 550 Q 1530 608 1680 550 Z" fill={EP001_PALETTE.village} stroke="#F5D27A" strokeWidth="3" />
              <text x="1530" y="532" textAnchor="middle" fill={EP001_PALETTE.village} fontSize="34" fontWeight="800" fontFamily={EP001_PALETTE.fontDisplay}>
                LỆ LÀNG
              </text>
            </g>
          </svg>

          <div style={{ position: "absolute", left: "50%", bottom: 185, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <EmperorCharacter scale={1.16} />
            <div style={{ padding: "8px 26px", borderRadius: 999, backgroundColor: EP001_PALETTE.gold, color: "#FFFBF2", fontFamily: EP001_PALETTE.fontDisplay, fontSize: 24, fontWeight: 800 }}>
              VUA LÊ THÁNH TÔNG
            </div>
          </div>
        </div>
      )}

      {p2 > 0.01 && (
        <div style={{ position: "absolute", inset: 0, opacity: p2 }}>
          <div style={{ position: "absolute", top: 82, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 52, fontWeight: 800, color: EP001_PALETTE.inkDark }}>
              ĐIỀU 260 · HỒNG ĐỨC THIỆN CHÍNH THƯ (1464)
            </div>
          </div>

          <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
            <path d="M 0 760 L 1920 760 L 1920 1080 L 0 1080 Z" fill="#D4C29A" />
            <rect x="740" y="544" width="440" height="22" rx="6" fill="#8C592C" stroke="#5A3514" strokeWidth="2" />
            <rect x="780" y="566" width="22" height="194" fill="#6E4420" />
            <rect x="1118" y="566" width="22" height="194" fill="#6E4420" />
          </svg>

          <div style={{ position: "absolute", left: 300, bottom: 200, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <ElderCharacter scale={1.14} holding="scroll" />
            <div style={{ padding: "8px 22px", borderRadius: 999, backgroundColor: EP001_PALETTE.village, color: "#FFFBF2", fontSize: 18, fontWeight: 800 }}>
              NHO GIẢ SOẠN HƯƠNG ƯỚC
            </div>
          </div>

          <div style={{ position: "absolute", right: 300, bottom: 200, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <MandarinCharacter scale={1.14} flip pose="pointing" />
            <div style={{ padding: "8px 22px", borderRadius: 999, backgroundColor: EP001_PALETTE.imperial, color: "#FFFBF2", fontSize: 18, fontWeight: 800 }}>
              QUAN NHA MÔN KIỂM DUYỆT
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: interpolate(scrollTransfer, [0, 1], [540, 815]),
              top: 404,
              width: 290,
              padding: "22px 26px",
              borderRadius: 12,
              backgroundColor: "#FFFDF8",
              color: EP001_PALETTE.inkDark,
              border: `4px solid ${EP001_PALETTE.gold}`,
              boxShadow: "0 16px 34px rgba(35,24,17,0.22)",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 28, fontWeight: 800 }}>KHOÁN ƯỚC LÀNG</div>
            <div style={{ marginTop: 10, height: 3, backgroundColor: EP001_PALETTE.gold, borderRadius: 2 }} />
            <div style={{ marginTop: 10, fontSize: 18, fontWeight: 800, color: EP001_PALETTE.village }}>✓ Không trái Phép nước</div>
          </div>

          <div style={{ position: "absolute", left: 882, top: 208, zIndex: 5 }}>
            <ImperialSeal line1="PHÊ CHUẨN" line2="1464" triggerFrame={Math.round(50.0 * fps)} size={156} color={EP001_PALETTE.imperial} rotateDeg={-6} />
          </div>
        </div>
      )}

      {p3 > 0.01 && (
        <div style={{ position: "absolute", top: 96, left: 84, right: 84, bottom: 168, opacity: p3, display: "flex", gap: 36 }}>
          <div style={{ flex: 1.15, borderRadius: 22, backgroundColor: EP001_PALETTE.bgCard, border: `2.5px solid ${EP001_PALETTE.gold}`, boxShadow: "0 14px 32px rgba(35,24,17,0.1)", padding: "28px 34px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: 17, fontWeight: 800, color: EP001_PALETTE.goldMuted, letterSpacing: 1.6 }}>CẢI CÁCH NĂM 1466</div>
              <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 40, fontWeight: 800, color: EP001_PALETTE.inkDark }}>Dân bầu 1 – 5 Xã trưởng theo số hộ</div>
            </div>

            <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-end", paddingBottom: 14 }}>
              {[1, 2, 3, 4, 5].map((num, idx) => {
                const s = spring({ frame: frame - Math.round((59.5 + idx * 1.1) * fps), fps, config: { damping: 14, stiffness: 120 } });
                return (
                  <div key={num} style={{ display: "flex", flexDirection: "column", alignItems: "center", opacity: s, transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)` }}>
                    <VillageChiefCharacter scale={0.74} />
                    <div style={{ marginTop: 4, fontSize: 18, fontWeight: 800, color: EP001_PALETTE.goldMuted }}>#{num}</div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 19, fontWeight: 700, color: EP001_PALETTE.inkMid }}>
              <span>&lt;60 hộ: 1</span>
              <span>100–300 hộ: 2</span>
              <span>300–500 hộ: 4</span>
              <span style={{ color: EP001_PALETTE.imperial }}>&gt;500 hộ: 5 Xã trưởng</span>
            </div>
          </div>

          <div style={{ flex: 0.85, borderRadius: 22, backgroundColor: EP001_PALETTE.bgCard, border: `2.5px solid ${EP001_PALETTE.village}`, boxShadow: "0 14px 32px rgba(35,24,17,0.1)", padding: "28px 34px", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ width: "100%" }}>
              <div style={{ fontSize: 17, fontWeight: 800, color: EP001_PALETTE.village, letterSpacing: 1.6 }}>THỂ LỆ NĂM 1490</div>
              <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 40, fontWeight: 800, color: EP001_PALETTE.inkDark }}>Tách Đại xã &gt; 600 hộ</div>
            </div>

            <div style={{ position: "relative", width: 580, height: 320, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ position: "absolute", transform: `translateX(${-splitProgress * 145}px) scale(${interpolate(splitProgress, [0, 1], [0.95, 0.65])})` }}>
                <CommunalHouseSvg width={420} />
              </div>
              <div style={{ position: "absolute", transform: `translateX(${splitProgress * 145}px) scale(${interpolate(splitProgress, [0, 1], [0.95, 0.65])})`, opacity: splitProgress }}>
                <CommunalHouseSvg width={420} />
              </div>
            </div>

            <div style={{ fontSize: 22, fontWeight: 800, color: EP001_PALETTE.village }}>ĐẠI XÃ (&gt;600 HỘ) → 2 TIỂU XÃ</div>
          </div>
        </div>
      )}

      <SubtitleBar subtitles={subtitles} />
    </EditorialBackdrop>
  );
};
