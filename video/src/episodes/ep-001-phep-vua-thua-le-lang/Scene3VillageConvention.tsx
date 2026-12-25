import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EP001_PALETTE, SubtitleItem } from "./palette";
import {
  AnimatedCounter,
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

export const Scene3VillageConvention: React.FC<{
  subtitles: SubtitleItem[];
}> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const actA = interpolate(t, [28.4, 29.7], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const actB = Math.min(
    interpolate(t, [29.4, 30.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(t, [53.6, 54.8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
  const actC = interpolate(t, [54.4, 55.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const scrollUnroll = spring({ frame: frame - Math.round(31.0 * fps), fps, config: { damping: 16, stiffness: 65 } });
  const patrolWalk = Math.sin(t * 1.4) * 38;
  const redirectDot = (t * 0.7) % 1;

  return (
    <EditorialBackdrop sceneIndex={2}>
      {/* ACT A: Sunlit Đình Làng Courtyard + Archival Numbers */}
      {actA > 0.01 && (
        <div style={{ position: "absolute", inset: 0, opacity: actA }}>
          <BambooCluster side="left" opacity={0.55} />
          <BambooCluster side="right" opacity={0.55} />

          <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
            <path d="M 0 740 Q 960 715 1920 740 L 1920 1080 L 0 1080 Z" fill="#D4C29A" />
          </svg>

          <div style={{ position: "absolute", top: 90, left: 120, right: 120, display: "flex", justifyContent: "space-around", alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <AnimatedCounter target={500} startFrame={Math.round(5.0 * fps)} suffix=" năm" color={EP001_PALETTE.gold} fontSize={68} />
              <div style={{ fontSize: 19, fontWeight: 800, color: EP001_PALETTE.inkMid }}>HƯƠNG ƯỚC THÀNH VĂN</div>
            </div>

            <div style={{ textAlign: "center", opacity: interpolate(t, [13.5, 14.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
              <AnimatedCounter target={646} startFrame={Math.round(14.0 * fps)} suffix=" quyển" color={EP001_PALETTE.village} fontSize={68} />
              <div style={{ fontSize: 19, fontWeight: 800, color: EP001_PALETTE.inkMid }}>VIỆN HÁN NÔM · 76,94% ĐỒNG BẰNG</div>
            </div>

            <div style={{ textAlign: "center", opacity: interpolate(t, [23.4, 24.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
              <AnimatedCounter target={4807} startFrame={Math.round(24.0 * fps)} suffix=" bản" color={EP001_PALETTE.imperial} fontSize={68} />
              <div style={{ fontSize: 19, fontWeight: 800, color: EP001_PALETTE.inkMid }}>KHO CẢI LƯƠNG ĐẦU TK XX</div>
            </div>
          </div>

          <div style={{ position: "absolute", left: "50%", bottom: 260, transform: "translateX(-50%)" }}>
            <CommunalHouseSvg width={660} />
          </div>

          <div style={{ position: "absolute", left: 380, bottom: 185 }}><VillagerCharacter variant="farmer" scale={0.9} /></div>
          <div style={{ position: "absolute", left: 650, bottom: 185 }}><ElderCharacter scale={0.94} holding="scroll" /></div>
          <div style={{ position: "absolute", right: 640, bottom: 185 }}><ElderCharacter scale={0.93} flip holding="fan" /></div>
          <div style={{ position: "absolute", right: 370, bottom: 185 }}><VillagerCharacter variant="patrol" scale={0.88} flip /></div>
        </div>
      )}

      {/* ACT B: Elder Unrolling Giant Sunlit Parchment Scroll */}
      {actB > 0.01 && (
        <div style={{ position: "absolute", top: 96, left: 84, right: 84, bottom: 168, opacity: actB, display: "flex", alignItems: "center", gap: 34 }}>
          <div style={{ flex: "0 0 250px", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <ElderCharacter scale={1.14} holding="scroll" />
            <div style={{ padding: "6px 16px", borderRadius: 999, backgroundColor: EP001_PALETTE.village, color: "#FFFBF2", fontSize: 16, fontWeight: 800 }}>
              NHO SĨ SOẠN THẢO
            </div>
          </div>

          <div style={{ flex: 1, height: 590, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 34, height: 610, borderRadius: 16, background: "linear-gradient(90deg, #6E421B, #C58C44, #5A3514)", border: "2px solid #9A6414", zIndex: 3 }} />
            <div
              style={{
                width: `${scrollUnroll * 1240}px`,
                height: 550,
                background: "linear-gradient(180deg, #FFFDF7 0%, #F5E8CE 100%)",
                borderTop: `4px solid ${EP001_PALETTE.gold}`,
                borderBottom: `4px solid ${EP001_PALETTE.gold}`,
                boxShadow: "0 18px 40px rgba(35,24,17,0.16)",
                overflow: "hidden",
                padding: "36px 46px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 17, fontWeight: 800, color: EP001_PALETTE.goldMuted, letterSpacing: 2 }}>
                    LÀNG GIÁP NHẤT (HÀ NAM) · 1898
                  </div>
                  <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 44, fontWeight: 800, color: EP001_PALETTE.inkDark, marginTop: 4 }}>
                    100 Trang · 260 Điều · 53 Mảng
                  </div>
                </div>
                <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 34, fontWeight: 800, color: EP001_PALETTE.village }}>
                  QUỲNH ĐÔI · 115 ĐIỀU
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }}>
                {[
                  {
                    label: "Ruộng công",
                    svg: (
                      <svg width="44" height="44" viewBox="0 0 44 44">
                        <path d="M 22 38 Q 22 22 14 8" stroke="#C58318" strokeWidth="3" fill="none" strokeLinecap="round" />
                        <path d="M 22 38 Q 24 22 32 10" stroke="#D99B26" strokeWidth="3" fill="none" strokeLinecap="round" />
                        <ellipse cx="15" cy="14" rx="4" ry="2.2" transform="rotate(-35 15 14)" fill="#E8B43C" />
                        <ellipse cx="29" cy="16" rx="4" ry="2.2" transform="rotate(35 29 16)" fill="#E8B43C" />
                        <ellipse cx="18" cy="22" rx="4" ry="2.2" transform="rotate(-30 18 22)" fill="#E8B43C" />
                        <ellipse cx="26" cy="24" rx="4" ry="2.2" transform="rotate(30 26 24)" fill="#E8B43C" />
                      </svg>
                    ),
                  },
                  {
                    label: "Đắp đê",
                    svg: (
                      <svg width="44" height="44" viewBox="0 0 44 44">
                        <path d="M 6 32 Q 14 26 22 32 T 38 32" stroke="#2B7A9E" strokeWidth="3.2" fill="none" strokeLinecap="round" />
                        <path d="M 6 24 Q 14 18 22 24 T 38 24" stroke="#459BC2" strokeWidth="2.8" fill="none" strokeLinecap="round" />
                        <path d="M 8 16 L 18 10 L 36 16" stroke="#8C6230" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                  },
                  {
                    label: "Tuần phòng",
                    svg: (
                      <svg width="44" height="44" viewBox="0 0 44 44">
                        <line x1="22" y1="6" x2="22" y2="12" stroke="#7A4F22" strokeWidth="2.5" />
                        <rect x="13" y="12" width="18" height="22" rx="7" fill="#E85B3C" stroke="#8C1E14" strokeWidth="2" />
                        <line x1="22" y1="12" x2="22" y2="34" stroke="#F4CD73" strokeWidth="1.5" />
                        <line x1="22" y1="34" x2="22" y2="40" stroke="#C58318" strokeWidth="2.5" />
                      </svg>
                    ),
                  },
                  {
                    label: "Nộp cheo",
                    svg: (
                      <svg width="44" height="44" viewBox="0 0 44 44">
                        <circle cx="17" cy="22" r="9" fill="none" stroke="#C23426" strokeWidth="3" />
                        <circle cx="27" cy="22" r="9" fill="none" stroke="#C58318" strokeWidth="3" />
                        <circle cx="22" cy="12" r="3" fill="#2E6B4B" />
                      </svg>
                    ),
                  },
                  {
                    label: "Ngôi thứ đình",
                    svg: (
                      <svg width="44" height="44" viewBox="0 0 44 44">
                        <path d="M 5 22 Q 22 6 39 22 Z" fill="#C23426" stroke="#8C1E14" strokeWidth="1.8" />
                        <rect x="10" y="22" width="24" height="14" fill="#F2E2C2" stroke="#8C6230" strokeWidth="1.8" />
                        <line x1="16" y1="22" x2="16" y2="36" stroke="#6E4420" strokeWidth="2.2" />
                        <line x1="28" y1="22" x2="28" y2="36" stroke="#6E4420" strokeWidth="2.2" />
                      </svg>
                    ),
                  },
                  {
                    label: "Tuyển lính",
                    svg: (
                      <svg width="44" height="44" viewBox="0 0 44 44">
                        <path d="M 22 6 L 35 12 V 23 C 35 31 28 36 22 39 C 16 36 9 31 9 23 V 12 Z" fill="#2E6B4B" stroke="#1A422D" strokeWidth="2" />
                        <circle cx="22" cy="22" r="5" fill="#F4CD73" />
                      </svg>
                    ),
                  },
                  {
                    label: "Chia 5 Giáp",
                    svg: (
                      <svg width="44" height="44" viewBox="0 0 44 44">
                        <rect x="9" y="8" width="26" height="28" rx="3" fill="#FFF7E2" stroke="#C58318" strokeWidth="2.2" />
                        <line x1="14" y1="15" x2="30" y2="15" stroke="#5A422C" strokeWidth="2.2" />
                        <line x1="14" y1="22" x2="30" y2="22" stroke="#5A422C" strokeWidth="2.2" />
                        <line x1="14" y1="29" x2="24" y2="29" stroke="#C23426" strokeWidth="2.2" />
                      </svg>
                    ),
                  },
                  {
                    label: "25 Điều phạt",
                    red: true,
                    svg: (
                      <svg width="44" height="44" viewBox="0 0 44 44">
                        <line x1="22" y1="8" x2="22" y2="36" stroke="#C23426" strokeWidth="2.8" />
                        <line x1="10" y1="15" x2="34" y2="15" stroke="#C23426" strokeWidth="2.6" />
                        <path d="M 10 15 L 6 25 H 14 Z M 34 15 L 30 25 H 38 Z" fill="none" stroke="#C23426" strokeWidth="2" />
                        <line x1="14" y1="36" x2="30" y2="36" stroke="#C23426" strokeWidth="3" strokeLinecap="round" />
                      </svg>
                    ),
                  },
                ].map((item, idx) => {
                  const pop = spring({ frame: frame - Math.round((43.2 + idx * 0.45) * fps), fps, config: { damping: 14, stiffness: 140 } });
                  return (
                    <div
                      key={idx}
                      style={{
                        padding: "18px 16px",
                        borderRadius: 14,
                        backgroundColor: item.red ? "rgba(194, 52, 38, 0.14)" : "rgba(255, 255, 255, 0.78)",
                        border: `2px solid ${item.red ? EP001_PALETTE.imperial : EP001_PALETTE.borderSoft}`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 8,
                        opacity: pop,
                        transform: `scale(${interpolate(pop, [0, 1], [0.75, 1])})`,
                      }}
                    >
                      {item.svg}
                      <span style={{ fontSize: 21, fontWeight: 700, color: item.red ? EP001_PALETTE.imperial : EP001_PALETTE.inkDark }}>
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div style={{ width: 34, height: 610, borderRadius: 16, background: "linear-gradient(90deg, #6E421B, #C58C44, #5A3514)", border: "2px solid #9A6414", zIndex: 3 }} />
          </div>
        </div>
      )}

      {/* ACT C: Sunlit Character Vignettes (Hữu Bằng & Mộ Trạch) */}
      {actC > 0.01 && (
        <div style={{ position: "absolute", top: 96, left: 84, right: 84, bottom: 168, opacity: actC, display: "flex", gap: 36 }}>
          <div style={{ flex: 1, borderRadius: 22, backgroundColor: EP001_PALETTE.bgCard, border: `2.5px solid ${EP001_PALETTE.village}`, boxShadow: "0 14px 32px rgba(35,24,17,0.1)", position: "relative", overflow: "hidden", padding: 28 }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: EP001_PALETTE.village, letterSpacing: 1.5 }}>HƯƠNG ƯỚC HỮU BẰNG (ĐẦU TK XX)</div>
            <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 38, fontWeight: 800, marginTop: 4, color: EP001_PALETTE.inkDark }}>Tuần phiên giữ làng</div>
            <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
              <span style={{ padding: "8px 16px", borderRadius: 10, backgroundColor: EP001_PALETTE.villageSoft, fontSize: 19, fontWeight: 800, color: EP001_PALETTE.village }}>Bắt trộm: +1đ</span>
              <span style={{ padding: "8px 16px", borderRadius: 10, backgroundColor: EP001_PALETTE.goldSoft, fontSize: 19, fontWeight: 800, color: EP001_PALETTE.goldMuted }}>Bắt cướp: +10đ</span>
              <span style={{ padding: "8px 16px", borderRadius: 10, backgroundColor: EP001_PALETTE.imperialSoft, fontSize: 19, fontWeight: 800, color: EP001_PALETTE.imperial }}>Mất trộm: Đền!</span>
            </div>
            <div style={{ position: "absolute", bottom: 18, left: `calc(50% - 108px + ${patrolWalk}px)` }}>
              <VillagerCharacter variant="patrol" scale={1.06} />
            </div>
          </div>

          <div style={{ flex: 1.15, borderRadius: 22, backgroundColor: EP001_PALETTE.bgCard, border: `2.5px solid ${EP001_PALETTE.gold}`, boxShadow: "0 14px 32px rgba(35,24,17,0.1)", position: "relative", overflow: "hidden", padding: 28 }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: EP001_PALETTE.goldMuted, letterSpacing: 1.5 }}>HƯƠNG ƯỚC MỘ TRẠCH</div>
            <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 38, fontWeight: 800, marginTop: 4, color: EP001_PALETTE.inkDark }}>Hòa giải tại Đình trước khi lên Quan</div>

            <svg width="860" height="440" viewBox="0 0 860 440" style={{ position: "absolute", bottom: 0, left: 0 }}>
              <path d="M 185 180 Q 430 60 660 170" fill="none" stroke={EP001_PALETTE.imperial} strokeWidth="4" strokeDasharray="10 8" opacity="0.6" />
              <text x="430" y="96" textAnchor="middle" fill={EP001_PALETTE.imperial} fontSize="20" fontWeight="800">✕ Vượt cấp → Phạt 1 đồng</text>
              <path d="M 185 230 Q 330 300 440 250" fill="none" stroke={EP001_PALETTE.village} strokeWidth="5" />
              <circle cx={185 + (440 - 185) * redirectDot} cy={230 + (250 - 230) * redirectDot + Math.sin(redirectDot * Math.PI) * 34} r="8" fill={EP001_PALETTE.gold} />
            </svg>

            <div style={{ position: "absolute", left: 36, bottom: 14 }}><VillagerCharacter variant="farmer" scale={0.92} /></div>
            <div style={{ position: "absolute", left: 315, bottom: 14, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <ElderCharacter scale={0.95} flip holding="scroll" />
              <div style={{ padding: "5px 14px", borderRadius: 999, backgroundColor: EP001_PALETTE.village, color: "#FFFBF2", fontSize: 15, fontWeight: 800 }}>HÒA GIẢI LÀNG</div>
            </div>
            <div style={{ position: "absolute", right: 30, bottom: 20, opacity: 0.65 }}><MandarinCharacter scale={0.82} flip pose="stern" /></div>
          </div>
        </div>
      )}

      <SubtitleBar subtitles={subtitles} />
    </EditorialBackdrop>
  );
};
