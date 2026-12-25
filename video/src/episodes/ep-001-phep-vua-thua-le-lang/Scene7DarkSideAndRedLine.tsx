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
  MandarinCharacter,
  NotableCharacter,
  VillagerCharacter,
} from "./CharactersAndProps";

export const Scene7DarkSideAndRedLine: React.FC<{
  subtitles: SubtitleItem[];
}> = ({ subtitles }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const p1 = interpolate(t, [40.5, 41.7], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p2 = interpolate(t, [41.4, 42.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const slashHeight = interpolate(t, [44.0, 46.0], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const genReveal = interpolate(t, [32.5, 38.5], [0, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <EditorialBackdrop sceneIndex={6}>
      {p1 > 0.01 && (
        <div style={{ position: "absolute", top: 82, left: 72, right: 72, bottom: 164, opacity: p1, display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 50, fontWeight: 800, color: EP001_PALETTE.inkDark }}>
              "Dân chủ theo đẳng cấp" — Nguyễn Từ Chi
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", gap: 28 }}>
            <div style={{ flex: 1, borderRadius: 22, backgroundColor: EP001_PALETTE.bgCard, border: `2.5px solid ${EP001_PALETTE.gold}`, boxShadow: "0 14px 30px rgba(35,24,17,0.1)", position: "relative", overflow: "hidden", padding: 24, opacity: spring({ frame: frame - Math.round(10.5 * fps), fps, config: { damping: 15, stiffness: 120 } }) }}>
              <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 30, fontWeight: 800, color: EP001_PALETTE.goldMuted, textAlign: "center" }}>Họ lớn át họ nhỏ</div>
              <div style={{ position: "absolute", left: 58, bottom: 20 }}><NotableCharacter scale={0.94} /></div>
              <div style={{ position: "absolute", right: 50, bottom: 20 }}><VillagerCharacter variant="farmer" scale={0.7} flip /></div>
            </div>

            <div style={{ flex: 1, borderRadius: 22, backgroundColor: EP001_PALETTE.bgCard, border: `2.5px solid ${EP001_PALETTE.imperial}`, boxShadow: "0 14px 30px rgba(35,24,17,0.1)", position: "relative", overflow: "hidden", padding: 24, opacity: spring({ frame: frame - Math.round(16.0 * fps), fps, config: { damping: 15, stiffness: 120 } }) }}>
              <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 30, fontWeight: 800, color: EP001_PALETTE.imperial, textAlign: "center" }}>"Bất dự đình trung"</div>
              <div style={{ position: "absolute", right: -30, bottom: 130, opacity: 0.55 }}><CommunalHouseSvg width={360} /></div>
              <svg width="560" height="520" style={{ position: "absolute", inset: 0 }}>
                <line x1="270" y1="120" x2="270" y2="520" stroke={EP001_PALETTE.imperial} strokeWidth="4" strokeDasharray="10 8" />
              </svg>
              <div style={{ position: "absolute", left: 50, bottom: 18 }}><VillagerCharacter variant="woman" scale={0.92} /></div>
              <div style={{ position: "absolute", right: 32, bottom: 18, opacity: 0.65 }}><ElderCharacter scale={0.82} flip holding="fan" /></div>
            </div>

            <div style={{ flex: 1.15, borderRadius: 22, backgroundColor: EP001_PALETTE.bgCard, border: `2.5px solid ${EP001_PALETTE.imperial}`, boxShadow: "0 14px 30px rgba(35,24,17,0.1)", position: "relative", overflow: "hidden", padding: 24, display: "flex", flexDirection: "column", justifyContent: "space-between", opacity: spring({ frame: frame - Math.round(23.0 * fps), fps, config: { damping: 15, stiffness: 120 } }) }}>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 30, fontWeight: 800, color: EP001_PALETTE.inkDark }}>Dân ngụ cư · 8 Đời (Đông Ngạc)</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: EP001_PALETTE.imperial, marginTop: 4 }}>Khao vọng x2 chính tịch</div>
              </div>

              <div style={{ display: "flex", justifyContent: "center" }}><VillagerCharacter variant="migrant" scale={0.9} /></div>

              <div style={{ display: "flex", gap: 8 }}>
                {Array.from({ length: 8 }, (_, idx) => {
                  const active = genReveal >= idx + 0.5;
                  return (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        height: 46,
                        borderRadius: 8,
                        backgroundColor: active
                          ? idx === 7 ? EP001_PALETTE.village : EP001_PALETTE.imperial
                          : "rgba(35,24,17,0.1)",
                        color: active ? "#FFFBF2" : EP001_PALETTE.inkMuted,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 17,
                        fontWeight: 800,
                      }}
                    >
                      Đ{idx + 1}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {p2 > 0.01 && (
        <div style={{ position: "absolute", top: 82, left: 80, right: 80, bottom: 164, opacity: p2, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: EP001_PALETTE.fontDisplay, fontSize: 50, fontWeight: 800 }}>
              <span style={{ color: EP001_PALETTE.village }}>LỆ LÀNG TỰ QUẢN</span>{" "}
              <span style={{ color: EP001_PALETTE.imperial }}>|</span>{" "}
              <span style={{ color: EP001_PALETTE.imperial }}>PHÉP VUA TỐI THƯỢNG</span>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", position: "relative" }}>
            <div style={{ flex: 1, borderRadius: "22px 0 0 22px", background: "linear-gradient(180deg, rgba(235, 246, 238, 0.94) 0%, rgba(212, 230, 217, 0.94) 100%)", border: `2.5px solid ${EP001_PALETTE.village}`, borderRight: "none", position: "relative", overflow: "hidden", padding: 28 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                {["✓ Hòa giải dân sự", "✓ Tuần phòng", "✓ Ruộng công", "✓ Hôn tang · Ngôi thứ"].map((k, idx) => (
                  <span key={idx} style={{ padding: "10px 18px", borderRadius: 999, backgroundColor: "#FFFBF2", border: `1.5px solid ${EP001_PALETTE.village}`, fontSize: 19, fontWeight: 800, color: EP001_PALETTE.villageDark }}>
                    {k}
                  </span>
                ))}
              </div>
              <div style={{ position: "absolute", left: "50%", bottom: 90, transform: "translateX(-50%)", opacity: 0.92 }}><CommunalHouseSvg width={480} /></div>
              <div style={{ position: "absolute", left: 105, bottom: 12 }}><ElderCharacter scale={0.92} holding="scroll" /></div>
              <div style={{ position: "absolute", right: 105, bottom: 12 }}><VillagerCharacter variant="farmer" scale={0.88} flip /></div>
            </div>

            <div style={{ width: 14, display: "flex", justifyContent: "center" }}>
              <div style={{ width: 8, height: `${slashHeight}%`, background: `linear-gradient(180deg, ${EP001_PALETTE.imperial}, ${EP001_PALETTE.goldBright}, ${EP001_PALETTE.imperial})`, borderRadius: 99 }} />
            </div>

            <div style={{ flex: 1, borderRadius: "0 22px 22px 0", background: "linear-gradient(180deg, rgba(252, 238, 234, 0.94) 0%, rgba(240, 214, 206, 0.94) 100%)", border: `2.5px solid ${EP001_PALETTE.imperial}`, borderLeft: "none", position: "relative", overflow: "hidden", padding: 28 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, maxWidth: 640 }}>
                {["✕ Án mạng · Cướp của", "✕ Trọng tội Thập ác", "✕ An ninh triều đình", "✕ Điều 79 Mộ Trạch"].map((k, idx) => (
                  <span key={idx} style={{ padding: "10px 18px", borderRadius: 999, backgroundColor: "#FFFBF2", border: `1.5px solid ${EP001_PALETTE.imperial}`, fontSize: 19, fontWeight: 800, color: EP001_PALETTE.imperialDark }}>
                    {k}
                  </span>
                ))}
              </div>

              <div style={{ position: "absolute", left: 115, bottom: 12 }}><MandarinCharacter scale={1.08} pose="stern" /></div>
              <div style={{ position: "absolute", right: 110, bottom: 12 }}><ElderCharacter scale={0.9} flip holding="scroll" /></div>
              <div style={{ position: "absolute", top: 18, right: 24 }}>
                <ImperialSeal line1="CẤM TỰ XỬ" line2="TRÌNH QUAN" triggerFrame={Math.round(58.0 * fps)} size={150} color={EP001_PALETTE.imperial} rotateDeg={6} />
              </div>
            </div>
          </div>
        </div>
      )}

      <SubtitleBar subtitles={subtitles} />
    </EditorialBackdrop>
  );
};
