import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EP001_PALETTE, SubtitleItem } from "./palette";
import {
  AnimatedCounter,
  BambooCluster,
  EditorialBackdrop,
  SubtitleBar,
} from "./SharedElements";
import {
  MandarinCharacter,
  VillageChiefCharacter,
  VillagerCharacter,
} from "./CharactersAndProps";

export const Scene6LandRegisterDuel: React.FC<{
  subtitles: SubtitleItem[];
}> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const p1 = interpolate(t, [52.6, 53.8], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2 = interpolate(t, [53.5, 54.7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const hideShift = interpolate(t, [9.5, 16.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const northGlow = interpolate(t, [56.5, 58.2], [0.28, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const centralGlow = interpolate(t, [61.5, 63.2], [0.28, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const southGlow = interpolate(t, [65.5, 67.2], [0.28, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <EditorialBackdrop sceneIndex={5}>
      {p1 > 0.01 && (
        <div style={{ position: "absolute", inset: 0, opacity: p1 }}>
          <div style={{ position: "absolute", top: 78, left: 0, right: 0, textAlign: "center" }}>
            <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 54, fontWeight: 800 }}>
              <span style={{ color: EP001_PALETTE.village }}>ẨN LẬU ĐINH – ĐIỀN</span>{" "}
              <span style={{ color: EP001_PALETTE.gold }}>VS</span>{" "}
              <span style={{ color: EP001_PALETTE.imperial }}>CỔ LUẬT TRIỀU ĐÌNH</span>
            </div>
          </div>

          <svg width="1920" height="1080" style={{ position: "absolute", inset: 0 }}>
            <path d="M 0 765 L 1920 765 L 1920 1080 L 0 1080 Z" fill="#D5C49E" />
            <rect x="110" y="275" width="350" height="490" rx="22" fill="rgba(46, 107, 75, 0.14)" stroke={EP001_PALETTE.village} strokeWidth="3.5" strokeDasharray="10 8" opacity={hideShift} />
            {/* Stylized sunlit bamboo hedge inside the hidden-behind-bamboo zone */}
            <g opacity={hideShift * 0.42}>
              <line x1="158" y1="355" x2="152" y2="760" stroke={EP001_PALETTE.village} strokeWidth="7" strokeLinecap="round" />
              <line x1="210" y1="345" x2="216" y2="760" stroke={EP001_PALETTE.villageBright} strokeWidth="6" strokeLinecap="round" />
              <line x1="362" y1="350" x2="356" y2="760" stroke={EP001_PALETTE.villageBright} strokeWidth="6" strokeLinecap="round" />
              <line x1="414" y1="358" x2="420" y2="760" stroke={EP001_PALETTE.village} strokeWidth="7" strokeLinecap="round" />
              <path d="M 156 410 Q 198 386 246 406 Q 200 422 156 410 Z" fill={EP001_PALETTE.village} />
              <path d="M 212 455 Q 258 430 308 450 Q 260 468 212 455 Z" fill={EP001_PALETTE.villageBright} />
              <path d="M 360 402 Q 316 382 268 400 Q 316 418 360 402 Z" fill={EP001_PALETTE.village} />
              <path d="M 416 446 Q 370 424 322 444 Q 370 460 416 446 Z" fill={EP001_PALETTE.villageBright} />
            </g>
            <text x="285" y="325" textAnchor="middle" fill={EP001_PALETTE.village} fontSize="22" fontWeight="800" opacity={hideShift}>GIẤU SAU LŨY TRE</text>
          </svg>

          <div style={{ position: "absolute", left: 135, bottom: 205, display: "flex", opacity: 0.55 + 0.45 * (1 - hideShift * 0.4), transform: `scale(${1 - hideShift * 0.1})` }}>
            <VillagerCharacter variant="farmer" scale={0.84} />
            <div style={{ marginLeft: -55 }}><VillagerCharacter variant="farmer" scale={0.82} flip /></div>
          </div>

          <div style={{ position: "absolute", left: 525, bottom: 195, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <VillageChiefCharacter scale={1.06} stressed={t >= 28} />
            <div style={{ padding: "7px 18px", borderRadius: 999, backgroundColor: EP001_PALETTE.village, color: "#FFFBF2", fontSize: 17, fontWeight: 800 }}>SỔ KHAI GIẢM</div>
          </div>

          <div style={{ position: "absolute", left: 915, bottom: 195, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <MandarinCharacter scale={1.12} flip pose="pointing" />
            <div style={{ padding: "7px 18px", borderRadius: 999, backgroundColor: EP001_PALETTE.imperial, color: "#FFFBF2", fontSize: 17, fontWeight: 800 }}>QUAN BỘ HỘ</div>
          </div>

          <div style={{ position: "absolute", right: 100, top: 218, width: 520, display: "flex", flexDirection: "column", gap: 26 }}>
            <div style={{ padding: "26px 30px", borderRadius: 18, backgroundColor: EP001_PALETTE.bgCard, border: `3px solid ${EP001_PALETTE.imperial}`, boxShadow: "0 14px 32px rgba(35,24,17,0.12)", opacity: spring({ frame: frame - Math.round(28.5 * fps), fps, config: { damping: 15, stiffness: 120 } }) }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: EP001_PALETTE.imperial, letterSpacing: 1.4 }}>LÊ SƠ · 1483 · 722 ĐIỀU</div>
              <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 34, fontWeight: 800, color: EP001_PALETTE.inkDark, marginTop: 4 }}>Quốc Triều Hình Luật</div>
              <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
                <span style={{ padding: "6px 14px", borderRadius: 8, backgroundColor: EP001_PALETTE.goldSoft, fontSize: 17, fontWeight: 800, color: EP001_PALETTE.goldMuted }}>Điều 347: 4 năm đo lại</span>
                <span style={{ padding: "6px 14px", borderRadius: 8, backgroundColor: EP001_PALETTE.imperialSoft, fontSize: 17, fontWeight: 800, color: EP001_PALETTE.imperial }}>Điều 345: Phạt ẩn lậu</span>
              </div>
            </div>

            <div style={{ padding: "26px 30px", borderRadius: 18, backgroundColor: EP001_PALETTE.bgCard, border: `3px solid ${EP001_PALETTE.gold}`, boxShadow: "0 14px 32px rgba(35,24,17,0.12)", opacity: spring({ frame: frame - Math.round(46.0 * fps), fps, config: { damping: 15, stiffness: 120 } }) }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: EP001_PALETTE.goldMuted, letterSpacing: 1.4 }}>TRIỀU NGUYỄN · 398 ĐIỀU</div>
              <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 34, fontWeight: 800, color: EP001_PALETTE.inkDark, marginTop: 4 }}>Hoàng Việt Luật Lệ</div>
              <div style={{ marginTop: 12 }}>
                <span style={{ padding: "6px 16px", borderRadius: 8, backgroundColor: EP001_PALETTE.imperialSoft, fontSize: 18, fontWeight: 800, color: EP001_PALETTE.imperial }}>Điều 74: Ẩn lậu đinh khẩu</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {p2 > 0.01 && (
        <div style={{ position: "absolute", top: 88, left: 88, right: 88, bottom: 164, opacity: p2, display: "flex", gap: 44, alignItems: "center" }}>
          <BambooCluster side="right" opacity={0.35} />

          <div style={{ flex: "0 0 640px", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <svg width="640" height="680" viewBox="0 0 640 680">
              <g transform="translate(-52, 0)">
                <path d="M 175 40 Q 255 25 325 70 Q 345 115 290 160 Q 250 185 235 205 L 185 185 Q 145 140 140 90 Z" fill={EP001_PALETTE.imperial} fillOpacity={northGlow * 0.85} stroke="#FFFBF2" strokeWidth="3.5" />
                <path d="M 235 205 Q 290 250 325 325 Q 355 400 330 465 L 275 450 Q 270 385 245 315 Q 210 255 185 185 Z" fill={EP001_PALETTE.gold} fillOpacity={centralGlow * 0.85} stroke="#FFFBF2" strokeWidth="3.5" />
                <path d="M 330 465 Q 320 535 265 590 Q 215 625 190 610 Q 175 565 205 515 Q 245 480 275 450 Z" fill={EP001_PALETTE.village} fillOpacity={southGlow * 0.88} stroke="#FFFBF2" strokeWidth="3.5" />
              </g>

              <g opacity={northGlow}>
                <line x1="243" y1="105" x2="325" y2="105" stroke={EP001_PALETTE.imperial} strokeWidth="3" />
                <circle cx="243" cy="105" r="8" fill={EP001_PALETTE.imperial} />
                <text x="338" y="112" fill={EP001_PALETTE.imperial} fontSize="30" fontWeight="800" fontFamily={EP001_PALETTE.fontDisplay}>1805 · Miền Bắc</text>
              </g>

              <g opacity={centralGlow}>
                <line x1="270" y1="335" x2="325" y2="335" stroke={EP001_PALETTE.goldMuted} strokeWidth="3" />
                <circle cx="270" cy="335" r="8" fill={EP001_PALETTE.gold} />
                <text x="338" y="342" fill={EP001_PALETTE.goldMuted} fontSize="30" fontWeight="800" fontFamily={EP001_PALETTE.fontDisplay}>1811–1818 · Trung</text>
              </g>

              <g opacity={southGlow}>
                <line x1="246" y1="545" x2="325" y2="545" stroke={EP001_PALETTE.village} strokeWidth="3" />
                <circle cx="246" cy="545" r="8" fill={EP001_PALETTE.village} />
                <text x="338" y="552" fill={EP001_PALETTE.village} fontSize="29" fontWeight="800" fontFamily={EP001_PALETTE.fontDisplay}>1836 · Nam Kỳ</text>
              </g>
            </svg>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 32 }}>
            <div style={{ display: "flex", gap: 24 }}>
              {[
                { name: "BẢN GIÁP", place: "Bộ Hộ Huế", color: EP001_PALETTE.imperial, delay: 70.5 },
                { name: "BẢN ẤT", place: "Trấn / Tỉnh", color: EP001_PALETTE.gold, delay: 72.0 },
                { name: "BẢN BÍNH", place: "Làng / Xã", color: EP001_PALETTE.village, delay: 73.5 },
              ].map((b, idx) => {
                const s = spring({ frame: frame - Math.round(b.delay * fps), fps, config: { damping: 14, stiffness: 120 } });
                return (
                  <div
                    key={idx}
                    style={{
                      flex: 1,
                      height: 215,
                      borderRadius: 16,
                      backgroundColor: EP001_PALETTE.bgCard,
                      borderLeft: `14px solid ${b.color}`,
                      borderTop: `2px solid ${b.color}`,
                      borderRight: `2px solid ${b.color}`,
                      borderBottom: `2px solid ${b.color}`,
                      boxShadow: "0 12px 26px rgba(35,24,17,0.1)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      opacity: s,
                      transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px)`,
                    }}
                  >
                    <div style={{ fontSize: 15, fontWeight: 800, color: b.color, letterSpacing: 1.5 }}>ĐỊA BẠ</div>
                    <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 30, fontWeight: 800, color: EP001_PALETTE.inkDark }}>{b.name}</div>
                    <div style={{ fontSize: 19, color: EP001_PALETTE.inkMid, fontWeight: 600 }}>{b.place}</div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "22px 36px", borderRadius: 22, backgroundColor: EP001_PALETTE.bgCard, border: `2.5px solid ${EP001_PALETTE.gold}`, boxShadow: "0 14px 32px rgba(35,24,17,0.12)" }}>
              <div>
                <AnimatedCounter target={10106} startFrame={Math.round(77.5 * fps)} suffix=" tập" color={EP001_PALETTE.imperial} fontSize={74} />
                <div style={{ fontSize: 21, fontWeight: 800, color: EP001_PALETTE.inkDark }}>ĐỊA BẠ TRIỀU NGUYỄN CÒN LƯU GIỮ</div>
                <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 14 }}>
                  <AnimatedCounter target={17000} startFrame={Math.round(80.0 * fps)} suffix="+" color={EP001_PALETTE.village} fontSize={48} />
                  <span style={{ fontSize: 21, color: EP001_PALETTE.inkMid, fontWeight: 600 }}>đơn vị hành chính xưa</span>
                </div>
              </div>
              <MandarinCharacter scale={0.74} flip pose="scroll" />
            </div>
          </div>
        </div>
      )}

      <SubtitleBar subtitles={subtitles} />
    </EditorialBackdrop>
  );
};
