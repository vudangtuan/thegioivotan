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
import { EP001_PALETTE, SubtitleItem } from "./palette";

/** Luminous Daylight Giấy Dó & Silk Editorial Backdrop — NO top-left text! */
export const EditorialBackdrop: React.FC<{
  sceneIndex: number;
  totalScenes?: number;
  children: React.ReactNode;
}> = ({ sceneIndex, totalScenes = 8, children }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;

  const sceneProgress = Math.min(1, frame / Math.max(1, durationInFrames));
  const overallProgress = (sceneIndex + sceneProgress) / totalScenes;

  // Soft sunlit cloud & warm sun drift
  const sunX = 54 + Math.sin(t * 0.18) * 5;
  const cloudDrift1 = ((t * 14) % 2100) - 180;
  const cloudDrift2 = ((t * 9 + 920) % 2100) - 180;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: EP001_PALETTE.bgLight,
        fontFamily: EP001_PALETTE.fontBody,
        color: EP001_PALETTE.inkDark,
        overflow: "hidden",
      }}
    >
      {/* Bright sunlit Vietnamese silk sky gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 80% 60% at ${sunX}% 22%, #FFFDF6 0%, #F7ECDA 48%, #EADAC0 100%)`,
        }}
      />

      {/* Soft painted clouds & distant jade-mist mountains */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <linearGradient id={`mtFar-${sceneIndex}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9AB5A4" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#D7DFC9" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id={`mtNear-${sceneIndex}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C9E88" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#C9D4B8" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Warm morning sun glow */}
        <circle cx="1360" cy="230" r="140" fill="#F8D88A" opacity="0.28" />
        <circle cx="1360" cy="230" r="82" fill="#FFE8AA" opacity="0.42" />

        {/* Stylized traditional Vietnamese drifting clouds (Mây ngũ sắc cách điệu) */}
        <g transform={`translate(${cloudDrift1}, 125)`} opacity="0.58">
          <path
            d="M 0 38 Q 28 8 68 20 Q 96 -6 142 14 Q 178 4 206 28 Q 222 44 196 48 L 16 48 Q -6 46 0 38 Z"
            fill="#FFFDF8"
          />
        </g>
        <g transform={`translate(${cloudDrift2}, 210)`} opacity="0.46">
          <path
            d="M 0 30 Q 24 4 58 14 Q 88 -4 128 12 Q 158 6 176 26 Q 186 38 164 40 L 14 40 Q -4 38 0 30 Z"
            fill="#FFFDF8"
          />
        </g>

        {/* Distant layered misty mountains */}
        <path
          d="M 0 680 Q 220 530 480 615 Q 760 475 1080 595 Q 1380 480 1660 575 Q 1810 530 1920 580 L 1920 820 L 0 820 Z"
          fill={`url(#mtFar-${sceneIndex})`}
        />
        <path
          d="M 0 725 Q 310 610 640 685 Q 980 585 1320 675 Q 1620 600 1920 690 L 1920 850 L 0 850 Z"
          fill={`url(#mtNear-${sceneIndex})`}
        />

        {/* Subtle hand-crafted paper grain border corners */}
        <path
          d="M 32 74 L 32 32 L 74 32 M 1846 32 L 1888 32 L 1888 74 M 32 1006 L 32 1048 L 74 1048 M 1846 1048 L 1888 1048 L 1888 1006"
          fill="none"
          stroke={EP001_PALETTE.goldMuted}
          strokeWidth="2"
          opacity="0.32"
        />
      </svg>

      {/* Main animated 2D scene stage */}
      <AbsoluteFill>{children}</AbsoluteFill>

      {/* Top-Right ONLY subtle channel watermark (Top-left is 100% clean per user request!) */}
      <div
        style={{
          position: "absolute",
          top: 26,
          right: 54,
          display: "flex",
          alignItems: "center",
          gap: 10,
          opacity: 0.85,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("logo.png")}
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: `1.5px solid ${EP001_PALETTE.gold}`,
            objectFit: "cover",
            boxShadow: "0 2px 8px rgba(35,24,17,0.18)",
          }}
        />
        <span
          style={{
            fontFamily: EP001_PALETTE.fontDisplay,
            fontSize: 18,
            fontWeight: 800,
            color: EP001_PALETTE.inkMid,
            letterSpacing: 0.8,
          }}
        >
          THỜI GIAN VÔ TẬN
        </span>
      </div>

      {/* Bottom ultra-thin episode progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 5,
          backgroundColor: "rgba(35, 24, 17, 0.08)",
        }}
      >
        <div
          style={{
            width: `${overallProgress * 100}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${EP001_PALETTE.imperial} 0%, ${EP001_PALETTE.goldBright} 52%, ${EP001_PALETTE.village} 100%)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Burned-in on-screen subtitles disabled per user preference (audioMeta timings kept for optional YouTube SRT). */
export const SubtitleBar: React.FC<{
  subtitles: SubtitleItem[];
}> = () => {
  return null;
};

/** Authentic carved vermilion seal stamp (Triện đỏ trên giấy dó sáng). */
export const ImperialSeal: React.FC<{
  line1: string;
  line2?: string;
  triggerFrame: number;
  size?: number;
  color?: string;
  rotateDeg?: number;
}> = ({
  line1,
  line2,
  triggerFrame,
  size = 165,
  color = EP001_PALETTE.imperial,
  rotateDeg = -6,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - triggerFrame;
  if (local < 0) return null;

  const slam = spring({
    frame: local,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(slam, [0, 1], [2.1, 1]);
  const opacity = interpolate(local, [0, 4], [0, 1], { extrapolateRight: "clamp" });
  const ringScale = interpolate(local, [0, 22], [0.85, 1.8], { extrapolateRight: "clamp" });
  const ringOpacity = interpolate(local, [0, 22], [0.55, 0], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${scale}) rotate(${rotateDeg}deg)`,
        opacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -12,
          borderRadius: 14,
          border: `3px solid ${color}`,
          transform: `scale(${ringScale})`,
          opacity: ringOpacity,
        }}
      />
      <div
        style={{
          width: size,
          height: size,
          borderRadius: 10,
          border: `5px solid ${color}`,
          backgroundColor: "rgba(255, 250, 240, 0.94)",
          boxShadow: `0 12px 30px rgba(194, 52, 38, 0.24)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 10,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 6,
            borderRadius: 5,
            border: `2px solid ${color}`,
            opacity: 0.8,
          }}
        />
        <div
          style={{
            fontFamily: EP001_PALETTE.fontDisplay,
            fontSize: Math.round(size * 0.19),
            fontWeight: 800,
            color,
            letterSpacing: 1.3,
            textAlign: "center",
            lineHeight: 1.15,
          }}
        >
          {line1}
        </div>
        {line2 && (
          <div
            style={{
              marginTop: 4,
              fontFamily: EP001_PALETTE.fontBody,
              fontSize: Math.round(size * 0.112),
              fontWeight: 800,
              color: EP001_PALETTE.inkMid,
              letterSpacing: 1.2,
              textTransform: "uppercase",
              textAlign: "center",
            }}
          >
            {line2}
          </div>
        )}
      </div>
    </div>
  );
};

/** Lush sunlit Vietnamese Bamboo Grove swaying gently in daylight breeze. */
export const BambooCluster: React.FC<{
  side: "left" | "right";
  opacity?: number;
}> = ({ side, opacity = 0.92 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sway1 = Math.sin(t * 1.15) * 3.2;
  const sway2 = Math.cos(t * 0.9 + 1.1) * 2.5;
  const flip = side === "right" ? -1 : 1;

  return (
    <svg
      width="430"
      height="820"
      viewBox="0 0 430 820"
      style={{
        position: "absolute",
        bottom: 0,
        [side]: -24,
        transform: `scaleX(${flip})`,
        opacity,
        pointerEvents: "none",
      }}
    >
      <defs>
        <linearGradient id={`bStalk-${side}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#26593D" />
          <stop offset="55%" stopColor="#4F9368" />
          <stop offset="100%" stopColor="#2F6A49" />
        </linearGradient>
      </defs>

      {/* Back sunlit bamboo stalks */}
      <g transform={`rotate(${sway2 * 0.55} 110 820)`} opacity="0.52">
        <path d="M 78 820 Q 94 520 124 120" stroke="#6CA67E" strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M 150 820 Q 170 500 218 180" stroke="#7CB48C" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M 120 205 Q 186 176 232 214 Q 172 210 120 205 Z" fill="#6AA47C" />
        <path d="M 205 270 Q 272 246 314 286 Q 254 280 205 270 Z" fill="#6AA47C" />
      </g>

      {/* Foreground rich green bamboo stalks & graceful leaves */}
      <g transform={`rotate(${sway1 * 0.65} 65 820)`}>
        <path d="M 48 820 Q 64 470 100 36" stroke={`url(#bStalk-${side})`} strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d="M 118 820 Q 144 500 192 108" stroke={`url(#bStalk-${side})`} strokeWidth="12" fill="none" strokeLinecap="round" />
        {[175, 310, 450, 595, 720].map((y, idx) => (
          <line
            key={idx}
            x1={52 + (720 - y) * 0.055}
            y1={y}
            x2={74 + (720 - y) * 0.055}
            y2={y}
            stroke="#D6E6B8"
            strokeWidth="3"
            opacity="0.75"
          />
        ))}
        {/* Sunlit bamboo leaf clusters */}
        <path d="M 96 112 Q 184 68 250 116 Q 172 114 96 112 Z" fill="#3D855F" />
        <path d="M 96 116 Q 172 126 226 168 Q 160 150 96 116 Z" fill="#2E6B4B" />
        <path d="M 86 225 Q 176 190 238 234 Q 162 230 86 225 Z" fill="#4E946B" />
        <path d="M 182 184 Q 268 148 332 188 Q 250 192 182 184 Z" fill="#3D855F" />
        <path d="M 182 190 Q 255 204 304 246 Q 238 228 182 190 Z" fill="#2A6144" />
        <path d="M 164 342 Q 252 310 310 356 Q 236 350 164 342 Z" fill="#4E946B" />
      </g>
    </svg>
  );
};

/** Sunlit Illustrated Vietnamese Village Gate (Cổng Làng Cổ — Daylight terracotta & cream masonry). */
export const VillageGateSvg: React.FC<{
  width?: number;
  glowVillage?: number;
}> = ({ width = 560, glowVillage = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lanternGlow = 0.8 + 0.2 * Math.sin((frame / fps) * 3.0);

  return (
    <svg width={width} height={width * 0.72} viewBox="0 0 560 400">
      <defs>
        <linearGradient id="dayRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D64A36" />
          <stop offset="65%" stopColor="#AD3020" />
          <stop offset="100%" stopColor="#7C1E14" />
        </linearGradient>
        <linearGradient id="dayWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2E2C4" />
          <stop offset="100%" stopColor="#D9C19A" />
        </linearGradient>
        <linearGradient id="archInterior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B2B1E" />
          <stop offset="100%" stopColor="#6D5842" />
        </linearGradient>
      </defs>

      {/* Soft ground contact shadow */}
      <ellipse cx="280" cy="376" rx="255" ry="18" fill="rgba(58, 41, 24, 0.22)" />

      {/* Protective green aura arc */}
      {glowVillage > 0 && (
        <path
          d="M 38 355 A 248 255 0 0 1 522 355"
          fill="none"
          stroke={EP001_PALETTE.villageBright}
          strokeWidth="3.5"
          strokeDasharray="10 8"
          opacity={0.48 * glowVillage}
        />
      )}

      {/* Stone base plinth */}
      <rect x="44" y="346" width="472" height="18" rx="4" fill="#9E8B70" stroke="#6E5B44" strokeWidth="1.5" />
      <rect x="22" y="362" width="516" height="14" rx="4" fill="#827058" />

      {/* Warm cream-ochre plastered brick walls */}
      <rect x="92" y="172" width="376" height="174" fill="url(#dayWall)" stroke="#8F7350" strokeWidth="2.5" />
      {/* Architectural side pilasters with recessed decorative panels */}
      <rect x="74" y="150" width="34" height="196" fill="#E3CFA9" stroke="#8F7350" strokeWidth="2" />
      <rect x="452" y="150" width="34" height="196" fill="#E3CFA9" stroke="#8F7350" strokeWidth="2" />
      <rect x="120" y="210" width="60" height="96" rx="4" fill="none" stroke="#B69971" strokeWidth="2" />
      <rect x="380" y="210" width="60" height="96" rx="4" fill="none" stroke="#B69971" strokeWidth="2" />

      {/* Arched gate opening revealing warm sunlit village road inside */}
      <path
        d="M 205 346 L 205 245 A 75 75 0 0 1 355 245 L 355 346 Z"
        fill="url(#archInterior)"
        stroke="#7A5B36"
        strokeWidth="3.5"
      />
      {/* Sunlit inner pathway */}
      <path d="M 232 346 L 258 292 L 302 292 L 328 346 Z" fill="#C9B28B" opacity="0.55" />
      {/* Hanging red silk lantern */}
      <line x1="280" y1="172" x2="280" y2="212" stroke="#5A3D1F" strokeWidth="2.5" />
      <circle cx="280" cy="228" r={22 * lanternGlow} fill="#FFD575" opacity="0.32" />
      <ellipse cx="280" cy="226" rx="12" ry="15" fill={EP001_PALETTE.imperialBright} stroke={EP001_PALETTE.goldBright} strokeWidth="2" />

      {/* Lower sweeping terracotta tiled roof */}
      <path
        d="M 38 184 Q 84 168 122 122 L 438 122 Q 476 168 522 184 Q 456 188 432 174 L 128 174 Q 104 188 38 184 Z"
        fill="url(#dayRoof)"
        stroke="#6B1E14"
        strokeWidth="2.5"
      />

      {/* Crisp Carved Plaque "LỆ LÀNG" */}
      <rect x="208" y="130" width="144" height="36" rx="5" fill="#2E6B4B" stroke="#F4D27A" strokeWidth="2.5" />
      <text
        x="280"
        y="154"
        textAnchor="middle"
        fill="#FFFBF2"
        fontSize="17"
        fontWeight="800"
        fontFamily={EP001_PALETTE.fontDisplay}
        letterSpacing="2"
      >
        LỆ LÀNG
      </text>

      {/* Upper curved terracotta pagoda roof with golden ridge */}
      <path
        d="M 94 122 Q 148 94 184 56 L 376 56 Q 412 94 466 122 Q 408 125 388 112 L 172 112 Q 152 125 94 122 Z"
        fill="url(#dayRoof)"
        stroke="#6B1E14"
        strokeWidth="2.5"
      />
      {/* Roof tile rib lines */}
      {[150, 186, 224, 262, 300, 338, 376, 410].map((x, idx) => (
        <line key={idx} x1={x} y1="60" x2={x + (x - 280) * 0.25} y2="112" stroke="#F2C879" strokeWidth="1" opacity="0.35" />
      ))}
      <line x1="184" y1="54" x2="376" y2="54" stroke="#E8B44E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="280" cy="46" r="10" fill="#E8B44E" stroke="#7A4C10" strokeWidth="2" />
    </svg>
  );
};

/** Sunlit Illustrated Vietnamese Communal House (Đình Làng). */
export const CommunalHouseSvg: React.FC<{
  width?: number;
}> = ({ width = 460 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const smokeY = (t * 14) % 32;

  return (
    <svg width={width} height={width * 0.62} viewBox="0 0 460 285">
      <defs>
        <linearGradient id="dinhDayRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D64834" />
          <stop offset="100%" stopColor="#892217" />
        </linearGradient>
      </defs>

      <ellipse cx="230" cy="268" rx="205" ry="13" fill="rgba(58,41,24,0.22)" />

      {/* Gentle incense smoke */}
      <path
        d={`M 230 ${56 - smokeY} Q 222 ${38 - smokeY} 234 ${22 - smokeY}`}
        stroke="#7D6B58"
        strokeWidth="2"
        fill="none"
        opacity={interpolate(smokeY, [0, 32], [0.42, 0])}
      />

      {/* Stone plinth steps */}
      <rect x="44" y="236" width="372" height="16" rx="3" fill="#B5A082" stroke="#7D684D" strokeWidth="1.5" />
      <rect x="26" y="250" width="408" height="15" rx="3" fill="#9A8569" />

      {/* Wooden interior & ironwood pillars (Cột lim) */}
      <rect x="86" y="148" width="288" height="88" fill="#523724" stroke="#362214" strokeWidth="2" />
      {[106, 166, 230, 294, 354].map((x, idx) => (
        <rect key={idx} x={x - 7} y="144" width="14" height="92" fill="#854E2A" stroke="#452712" strokeWidth="1.5" />
      ))}

      {/* Red lacquered plaque inside Đình */}
      <rect x="196" y="156" width="68" height="22" rx="3" fill={EP001_PALETTE.imperial} stroke="#F3CE74" strokeWidth="2" />

      {/* Grand sweeping Đình roof with upturned dragon eaves */}
      <path
        d="M 14 156 Q 74 134 124 66 L 336 66 Q 386 134 446 156 Q 384 162 356 146 L 104 146 Q 76 162 14 156 Z"
        fill="url(#dinhDayRoof)"
        stroke="#6B1C12"
        strokeWidth="2.5"
      />
      {[155, 192, 230, 268, 305].map((x, idx) => (
        <line key={idx} x1={x} y1="70" x2={x + (x - 230) * 0.45} y2="145" stroke="#F4CE7A" strokeWidth="1.2" opacity="0.35" />
      ))}
      <line x1="124" y1="64" x2="336" y2="64" stroke="#E8B44E" strokeWidth="5" strokeLinecap="round" />
      <circle cx="230" cy="54" r="9" fill="#E8B44E" stroke="#7A4C10" strokeWidth="2" />
    </svg>
  );
};

/** Smoothly animated integer counter formatted in Vietnamese locale. */
export const AnimatedCounter: React.FC<{
  target: number;
  startFrame: number;
  durationFrames?: number;
  suffix?: string;
  color?: string;
  fontSize?: number;
}> = ({
  target,
  startFrame,
  durationFrames = 42,
  suffix = "",
  color = EP001_PALETTE.imperial,
  fontSize = 62,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const eased = 1 - Math.pow(1 - progress, 3);
  const current = Math.round(target * eased);
  const formatted = current.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return (
    <span
      style={{
        fontFamily: EP001_PALETTE.fontDisplay,
        fontSize,
        fontWeight: 800,
        color,
        letterSpacing: 1,
      }}
    >
      {formatted}
      {suffix}
    </span>
  );
};
