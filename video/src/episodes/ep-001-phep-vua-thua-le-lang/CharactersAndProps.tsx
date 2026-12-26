import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

/**
 * High-Craft 2D Editorial Historical Vietnamese Character Library — drawn 100% in code.
 * Design principles:
 *  - Adult editorial proportions (~1:6.2), strictly non-Chibi
 *  - Bright, warm sunlit Vietnamese giấy dó & silk illustration aesthetic
 *  - Sculpted faces: oval jawlines, ears, sideburns/hair, eyebrows, catchlight eyes, subtle noses, natural smiles/beards
 *  - Proper arms, cuffs, and hands holding historically authentic props (chiếu chỉ, hương ước, mộc triện, bó lúa chín, tiền đồng cổ)
 *  - Smooth continuous animation: breathing, blinking, gentle head & arm motion, swaying tassels
 */

const useBlink = (frame: number, offset: number = 0): boolean => {
  const cycle = (frame + offset) % 135;
  return cycle >= 128 && cycle <= 132;
};

/** 1. Quan Triều Đình / Quan Huyện — Layered vermilion silk áo thụng, gold thủy ba hem, embroidered crane bổ tử, refined mũ cánh chuồn. */
export const MandarinCharacter: React.FC<{
  scale?: number;
  flip?: boolean;
  pose?: "pointing" | "scroll" | "stern";
}> = ({ scale = 1, flip = false, pose = "scroll" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const breath = Math.sin(t * 2.0) * 1.5;
  const armWave = Math.sin(t * 2.2) * 3.8;
  const headTilt = Math.sin(t * 1.1) * 1.3;
  const blink = useBlink(frame, 17);

  return (
    <svg
      width={240 * scale}
      height={410 * scale}
      viewBox="0 0 240 410"
      style={{
        transform: flip ? "scaleX(-1)" : undefined,
        overflow: "visible",
      }}
    >
      <defs>
        <linearGradient id="manRobe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E64B38" />
          <stop offset="50%" stopColor="#C43223" />
          <stop offset="100%" stopColor="#8E1F14" />
        </linearGradient>
        <linearGradient id="manSleeve" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#EE5A47" />
          <stop offset="100%" stopColor="#A62519" />
        </linearGradient>
        <linearGradient id="manSkin" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FBE0C4" />
          <stop offset="65%" stopColor="#F2C8A0" />
          <stop offset="100%" stopColor="#DFAC82" />
        </linearGradient>
        <linearGradient id="manHat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#463830" />
          <stop offset="60%" stopColor="#261E1A" />
          <stop offset="100%" stopColor="#140F0D" />
        </linearGradient>
      </defs>

      {/* Soft sunlit ground shadow */}
      <ellipse cx="120" cy="390" rx="58" ry="11" fill="rgba(56, 38, 22, 0.22)" />

      <g transform={`translate(0, ${breath})`}>
        {/* Embroidered Official Boots (Hài quan mũi cong) */}
        <path
          d="M 82 368 Q 72 387 96 388 L 107 386 L 108 368 Z"
          fill="#261B15"
          stroke="#D9A036"
          strokeWidth="1.5"
        />
        <path
          d="M 132 368 L 133 386 L 144 388 Q 168 387 158 368 Z"
          fill="#261B15"
          stroke="#D9A036"
          strokeWidth="1.5"
        />

        {/* Ivory Silk Under-robe (Áo lót lụa trắng ngà) */}
        <path
          d="M 64 348 L 176 348 L 182 372 L 58 372 Z"
          fill="#FBF3E4"
          stroke="#D3BE97"
          strokeWidth="1.4"
        />
        <line x1="120" y1="350" x2="120" y2="371" stroke="#E0CEAE" strokeWidth="1.4" />

        {/* Flowing Vermilion Ceremonial Robe (Áo thụng cổ tròn) */}
        <path
          d="M 80 132 Q 62 240 52 355 L 188 355 Q 178 240 160 132 Z"
          fill="url(#manRobe)"
          stroke="#751A10"
          strokeWidth="2"
        />
        {/* Soft sunlit left-side sheen & silk drapery folds */}
        <path
          d="M 86 144 Q 72 240 62 350 L 76 350 Q 84 242 94 146 Z"
          fill="rgba(255, 224, 186, 0.14)"
        />
        <path
          d="M 98 242 Q 92 296 84 353 M 144 242 Q 150 296 156 353"
          stroke="#781A11"
          strokeWidth="1.8"
          fill="none"
          opacity="0.4"
        />
        {/* Gold Thủy Ba wave embroidery band along lower hem */}
        <path d="M 55 336 L 185 336" stroke="#F4CD73" strokeWidth="2.8" />
        <path
          d="M 58 345 Q 72 337 86 345 T 114 345 T 142 345 T 170 345 L 182 345"
          fill="none"
          stroke="#F4CD73"
          strokeWidth="2"
          opacity="0.88"
        />

        {/* Layered White Silk & Gold Inner Collar (Cổ áo giao lĩnh lót trong) */}
        <path d="M 96 130 Q 120 156 144 130" fill="#FFFDF7" stroke="#DFAB47" strokeWidth="2.4" />
        <path d="M 101 130 Q 120 147 139 130" fill="none" stroke="#C43223" strokeWidth="1.8" />

        {/* Ornate Embroidered Mandarin Square (Bổ tử chim hạc & mây ngũ sắc) */}
        <rect x="92" y="162" width="56" height="50" rx="5" fill="#1D2638" stroke="#F4CD73" strokeWidth="2.5" />
        <rect x="96" y="166" width="48" height="42" rx="3" fill="none" stroke="#C58318" strokeWidth="1.1" />
        {/* Red sun & white crane silhouette inside bổ tử */}
        <circle cx="132" cy="175" r="4.5" fill="#EB5A42" />
        <path
          d="M 102 195 Q 112 183 121 187 Q 129 178 138 184"
          fill="none"
          stroke="#FFF7E2"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M 105 202 Q 113 198 120 202 Q 128 198 135 202"
          fill="none"
          stroke="#7EC4A4"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Jade & Gold Official Belt (Đai ngọc) */}
        <rect x="69" y="224" width="102" height="16" rx="5" fill="#2A1D14" stroke="#F4CD73" strokeWidth="2" />
        {[83, 101, 120, 139, 157].map((x, idx) => (
          <rect
            key={idx}
            x={x - 6}
            y="227"
            width="12"
            height="10"
            rx="2.2"
            fill={idx === 2 ? "#6AC29C" : "#F4CD73"}
          />
        ))}
        {/* Hanging embroidered belt pendant */}
        <path d="M 118 240 L 114 294 L 120 302 L 126 294 L 122 240 Z" fill="#F4CD73" opacity="0.9" />
        <line x1="120" y1="244" x2="120" y2="292" stroke="#C23426" strokeWidth="1.6" />

        {/* Back Wide Sleeve + Cream Cuff + Relaxed Left Hand */}
        <path
          d="M 82 140 Q 35 174 39 240 Q 59 248 79 230 Z"
          fill="#A62519"
          stroke="#751A10"
          strokeWidth="2"
        />
        <path d="M 39 230 Q 59 240 79 224 L 77 236 Q 57 252 39 242 Z" fill="#FBF2E0" />
        <ellipse cx="48" cy="242" rx="7.5" ry="6.5" fill="url(#manSkin)" stroke="#BD8960" strokeWidth="1.1" />

        {/* Animated Front Wide Sleeve & Expressive Sculpted Hand */}
        <g transform={`rotate(${pose === "pointing" ? -14 + armWave : armWave * 0.55} 152 148)`}>
          <path
            d="M 148 140 Q 198 158 212 204 Q 192 238 164 230 Q 158 194 140 168 Z"
            fill="url(#manSleeve)"
            stroke="#751A10"
            strokeWidth="2"
          />
          {/* Silk sleeve highlight */}
          <path d="M 156 148 Q 190 166 202 198" stroke="rgba(255,232,204,0.35)" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Cream & gold cuff */}
          <path d="M 196 194 L 213 204 L 198 222 L 184 210 Z" fill="#FFF9ED" stroke="#DFAB47" strokeWidth="1.5" />
          {/* Sculpted hand */}
          <ellipse cx="206" cy="202" rx="10" ry="8" fill="url(#manSkin)" stroke="#BD8960" strokeWidth="1.2" />

          {pose === "scroll" && (
            <g transform="translate(194, 152) rotate(-14)">
              <rect x="0" y="0" width="28" height="72" rx="4" fill="#F9DB86" stroke="#9A6414" strokeWidth="2" />
              <rect x="-4" y="-5" width="36" height="9" rx="3" fill="#8C1E14" stroke="#F4CD73" strokeWidth="1.3" />
              <rect x="-4" y="68" width="36" height="9" rx="3" fill="#8C1E14" stroke="#F4CD73" strokeWidth="1.3" />
              <line x1="14" y1="12" x2="14" y2="60" stroke="#C23426" strokeWidth="2.8" />
              {/* Fingers wrapping scroll */}
              <ellipse cx="14" cy="44" rx="7" ry="4" fill="url(#manSkin)" stroke="#BD8960" strokeWidth="1" />
            </g>
          )}
          {pose === "pointing" && (
            <g>
              <path d="M 212 200 L 238 192" stroke="#F2C8A0" strokeWidth="5.8" strokeLinecap="round" />
              <path d="M 212 200 L 238 192" stroke="#BD8960" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.5" />
            </g>
          )}
          {pose === "stern" && (
            <g>
              {/* Ivory Court Tablet (Hốt ngà) */}
              <path d="M 200 206 L 207 128 L 221 130 L 213 208 Z" fill="#FFFDF6" stroke="#C58318" strokeWidth="2" />
              <ellipse cx="207" cy="196" rx="7" ry="4.5" fill="url(#manSkin)" stroke="#BD8960" strokeWidth="1" />
            </g>
          )}
        </g>

        {/* Sculpted Dignified Head */}
        <g transform={`rotate(${headTilt} 120 116)`}>
          <rect x="110" y="109" width="20" height="24" rx="8" fill="#DCAC84" />
          {/* Ears with subtle inner curve */}
          <ellipse cx="95" cy="93" rx="5.5" ry="9" fill="#EBBF98" stroke="#BD8960" strokeWidth="1.2" />
          <ellipse cx="145" cy="93" rx="5.5" ry="9" fill="#EBBF98" stroke="#BD8960" strokeWidth="1.2" />
          {/* Oval sculpted face */}
          <path
            d="M 97 74 Q 97 115 120 120 Q 143 115 143 74 Q 143 58 120 58 Q 97 58 97 74 Z"
            fill="url(#manSkin)"
            stroke="#BD8960"
            strokeWidth="1.4"
          />
          {/* Subtle hair sideburns under hat */}
          <path d="M 97 74 L 97 86 L 101 82 L 101 74 Z" fill="#2A1E19" />
          <path d="M 143 74 L 143 86 L 139 82 L 139 74 Z" fill="#2A1E19" />
          {/* Warm soft cheek shading */}
          <ellipse cx="105" cy="98" rx="6" ry="3.2" fill="#E58872" opacity="0.22" />
          <ellipse cx="135" cy="98" rx="6" ry="3.2" fill="#E58872" opacity="0.22" />

          {/* Dignified eyebrows */}
          <path d="M 103 82 Q 109 78.5 116 82.5" stroke="#241914" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M 124 82.5 Q 131 78.5 137 82" stroke="#241914" strokeWidth="2.5" fill="none" strokeLinecap="round" />

          {/* Eyes with natural catchlight & blink */}
          {blink ? (
            <>
              <path d="M 105 90 Q 110 92 115 90" stroke="#241914" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M 125 90 Q 130 92 135 90" stroke="#241914" strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <ellipse cx="110" cy="90" rx="3.4" ry="3.6" fill="#231811" />
              <circle cx="111.2" cy="88.6" r="1.2" fill="#FFFFFF" />
              <ellipse cx="130" cy="90" rx="3.4" ry="3.6" fill="#231811" />
              <circle cx="131.2" cy="88.6" r="1.2" fill="#FFFFFF" />
            </>
          )}

          {/* Subtle nose */}
          <path d="M 120 88 L 118.5 97 L 122 98.2" stroke="#C28E66" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Refined mustache & scholar beard */}
          <path d="M 108 106 Q 120 100.5 132 106" stroke="#241914" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M 111 114 Q 120 135 129 114 Q 120 120 111 114 Z" fill="#2A1E19" />

          {/* Ornate Winged Cap (Mũ Cánh Chuồn) */}
          <path
            d="M 94 74 Q 58 65 42 74 Q 56 84 94 78 Z"
            fill="url(#manHat)"
            stroke="#EBB954"
            strokeWidth="2"
          />
          <path
            d="M 146 74 Q 182 65 198 74 Q 184 84 146 78 Z"
            fill="url(#manHat)"
            stroke="#EBB954"
            strokeWidth="2"
          />
          <path
            d="M 94 76 L 98 41 Q 120 29 142 41 L 146 76 Z"
            fill="url(#manHat)"
            stroke="#EBB954"
            strokeWidth="2.2"
          />
          {/* Gold headband & filigree medallion */}
          <rect x="94" y="67" width="52" height="7.5" rx="3" fill="#EBB954" />
          <circle cx="120" cy="53" r="6" fill="none" stroke="#F8D984" strokeWidth="2" />
          <circle cx="120" cy="53" r="2" fill="#F8D984" />
        </g>
      </g>
    </svg>
  );
};

/** 2. Hoàng Đế / Vua Lê Thánh Tông — Luminous Imperial Golden Hoàng Bào, ornate crown & pearl tassels. */
export const EmperorCharacter: React.FC<{ scale?: number }> = ({
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const breath = Math.sin(t * 1.8) * 1.5;
  const tassel = Math.sin(t * 2.4) * 3.5;
  const blink = useBlink(frame, 44);

  return (
    <svg width={260 * scale} height={430 * scale} viewBox="0 0 260 430" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="empGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F9D468" />
          <stop offset="55%" stopColor="#E0A52B" />
          <stop offset="100%" stopColor="#B37712" />
        </linearGradient>
        <linearGradient id="empSkin" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FCE1C6" />
          <stop offset="100%" stopColor="#E1B28B" />
        </linearGradient>
      </defs>

      <ellipse cx="130" cy="408" rx="68" ry="12" fill="rgba(56,38,22,0.22)" />

      <g transform={`translate(0, ${breath})`}>
        {/* Embroidered Royal Vermilion Hem */}
        <path d="M 60 368 L 200 368 L 208 392 L 52 392 Z" fill="#C43223" stroke="#F8DB82" strokeWidth="2" />
        {/* Golden Dragon Robe (Hoàng bào) */}
        <path
          d="M 84 140 Q 64 256 50 374 L 210 374 Q 196 256 176 140 Z"
          fill="url(#empGold)"
          stroke="#915D0D"
          strokeWidth="2.4"
        />
        <path d="M 92 152 Q 74 256 62 368 L 78 368 Q 88 258 102 154 Z" fill="rgba(255,250,232,0.2)" />
        {/* Royal Giao Lĩnh Collar */}
        <path d="M 102 140 L 130 176 L 158 140" fill="#FFFDF7" stroke="#C43223" strokeWidth="3.2" />
        {/* Imperial Dragon Medallion */}
        <circle cx="130" cy="206" r="28" fill="#C43223" stroke="#FCE292" strokeWidth="3" />
        <path d="M 114 210 Q 130 186 146 210 Q 130 224 114 210" fill="none" stroke="#FCE292" strokeWidth="2.8" />

        {/* Graceful Wide Sleeves with Ivory Cuffs */}
        <path d="M 86 148 Q 34 176 30 242 L 76 248 Z" fill="#D4A336" stroke="#915D0D" strokeWidth="2" />
        <path d="M 32 232 L 76 238 L 75 248 L 30 242 Z" fill="#FFF9ED" />
        <path d="M 174 148 Q 226 176 230 242 L 184 248 Z" fill="#D4A336" stroke="#915D0D" strokeWidth="2" />
        <path d="M 228 232 L 184 238 L 185 248 L 230 242 Z" fill="#FFF9ED" />

        {/* Jade Imperial Belt */}
        <rect x="74" y="242" width="112" height="17" rx="5" fill="#8C1E14" stroke="#FCE292" strokeWidth="2.2" />
        <rect x="118" y="239" width="24" height="23" rx="4" fill="#6AC29C" stroke="#FCE292" strokeWidth="2" />

        {/* Regal Head */}
        <rect x="120" y="114" width="20" height="26" rx="8" fill="#DCAC84" />
        <ellipse cx="104" cy="96" rx="5.5" ry="9" fill="#EBBF98" stroke="#BD8960" strokeWidth="1.2" />
        <ellipse cx="156" cy="96" rx="5.5" ry="9" fill="#EBBF98" stroke="#BD8960" strokeWidth="1.2" />
        <path d="M 106 76 Q 106 120 130 124 Q 154 120 154 76 Q 154 58 130 58 Q 106 58 106 76 Z" fill="url(#empSkin)" stroke="#BD8960" strokeWidth="1.4" />
        <ellipse cx="115" cy="100" rx="6" ry="3.2" fill="#E58872" opacity="0.22" />
        <ellipse cx="145" cy="100" rx="6" ry="3.2" fill="#E58872" opacity="0.22" />
        <path d="M 112 84 Q 119 80.5 125 84.5 M 135 84.5 Q 141 80.5 148 84" stroke="#241914" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {blink ? (
          <>
            <path d="M 114 92 Q 119 94 124 92" stroke="#241914" strokeWidth="2" fill="none" />
            <path d="M 136 92 Q 141 94 146 92" stroke="#241914" strokeWidth="2" fill="none" />
          </>
        ) : (
          <>
            <ellipse cx="119" cy="92" rx="3.4" ry="3.6" fill="#231811" />
            <circle cx="120.2" cy="90.6" r="1.2" fill="#FFF" />
            <ellipse cx="141" cy="92" rx="3.4" ry="3.6" fill="#231811" />
            <circle cx="142.2" cy="90.6" r="1.2" fill="#FFF" />
          </>
        )}
        <path d="M 130 90 L 128.5 99 L 132 100" stroke="#C28E66" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M 116 108 Q 130 102 144 108" stroke="#241914" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d="M 119 116 Q 130 144 141 116 Q 130 123 119 116 Z" fill="#241914" />

        {/* Imperial Crown (Mũ Bình Thiên / Xung Thiên) */}
        <path d="M 102 76 L 106 38 Q 130 24 154 38 L 158 76 Z" fill="#231814" stroke="#FCE292" strokeWidth="2.5" />
        <rect x="86" y="34" width="88" height="11" rx="4" fill="#F4C75C" stroke="#915D0D" strokeWidth="2" />
        <line x1="94" y1="45" x2={94 + tassel} y2="78" stroke="#F4C75C" strokeWidth="2.4" />
        <circle cx={94 + tassel} cy="80" r="4" fill="#C43223" />
        <line x1="166" y1="45" x2={166 + tassel} y2="78" stroke="#F4C75C" strokeWidth="2.4" />
        <circle cx={166 + tassel} cy="80" r="4" fill="#C43223" />
        <circle cx="130" cy="56" r="8" fill="#C43223" stroke="#FCE292" strokeWidth="2.2" />
      </g>
    </svg>
  );
};

/** 3. Bô Lão / Tiên Chỉ (Hội đồng Kỳ mục / Nho Sĩ) — Jade-emerald silk áo dài ngũ thân, multi-fold khăn đóng, layered white beard, sculpted hands. */
export const ElderCharacter: React.FC<{
  scale?: number;
  flip?: boolean;
  holding?: "scroll" | "cane" | "fan";
}> = ({ scale = 1, flip = false, holding = "scroll" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const breath = Math.sin(t * 1.9 + 1) * 1.5;
  const gesture = Math.sin(t * 2.0) * 3.5;
  const blink = useBlink(frame, 63);

  return (
    <svg
      width={230 * scale}
      height={400 * scale}
      viewBox="0 0 230 400"
      style={{
        transform: flip ? "scaleX(-1)" : undefined,
        overflow: "visible",
      }}
    >
      <defs>
        <linearGradient id="eldRobe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#45946B" />
          <stop offset="55%" stopColor="#2F6E4E" />
          <stop offset="100%" stopColor="#1E4C35" />
        </linearGradient>
        <linearGradient id="eldSkin" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#F9DEC2" />
          <stop offset="100%" stopColor="#DEB089" />
        </linearGradient>
      </defs>

      <ellipse cx="115" cy="382" rx="54" ry="10.5" fill="rgba(56,38,22,0.2)" />

      <g transform={`translate(0, ${breath})`}>
        {/* Flowing White Silk Trousers (Quần trắng ống rộng) & Traditional Sandals */}
        <path d="M 85 320 L 80 374 L 108 374 L 110 320 Z" fill="#FCF7EB" stroke="#D4C4A6" strokeWidth="1.4" />
        <path d="M 120 320 L 122 374 L 150 374 L 145 320 Z" fill="#FCF7EB" stroke="#D4C4A6" strokeWidth="1.4" />
        <ellipse cx="93" cy="378" rx="15" ry="5" fill="#4A321F" />
        <ellipse cx="137" cy="378" rx="15" ry="5" fill="#4A321F" />

        {/* Layered Jade-Emerald Silk Áo Dài Ngũ Thân */}
        <path
          d="M 78 130 Q 64 232 58 340 L 172 340 Q 166 232 152 130 Z"
          fill="url(#eldRobe)"
          stroke="#193F2C"
          strokeWidth="2"
        />
        {/* Sunlit jade highlight fold */}
        <path d="M 84 142 Q 72 234 66 336 L 78 336 Q 82 236 92 144 Z" fill="rgba(255,255,255,0.12)" />
        {/* Traditional diagonal ngũ thân placket + brass buttons */}
        <path d="M 115 130 Q 148 158 152 214 L 160 340" fill="none" stroke="#F0CC76" strokeWidth="2.2" />
        {[148, 170, 192, 214].map((y, idx) => (
          <circle key={idx} cx="145" cy={y} r="3.2" fill="#F6D57E" />
        ))}
        {/* Standing collar with white inner trim */}
        <path d="M 101 124 L 129 124 L 132 136 Q 115 142 98 136 Z" fill="#25573D" stroke="#F0CC76" strokeWidth="1.5" />

        {/* Back Sleeve + White Cuff + Visible Relaxed Left Hand */}
        <path
          d="M 78 140 Q 48 182 54 236 L 76 232 Q 74 192 84 162 Z"
          fill="#225239"
          stroke="#193F2C"
          strokeWidth="1.6"
        />
        <path d="M 54 228 L 76 225 L 76 234 L 55 237 Z" fill="#FCF7EB" />
        <ellipse cx="64" cy="240" rx="7.5" ry="6.5" fill="url(#eldSkin)" stroke="#BD8960" strokeWidth="1.1" />

        {/* Animated Front Sleeve & Authentic Prop */}
        <g transform={`rotate(${gesture} 148 148)`}>
          <path
            d="M 144 140 Q 186 164 195 210 L 167 222 Q 158 188 138 166 Z"
            fill="#489A70"
            stroke="#1E4C35"
            strokeWidth="1.8"
          />
          <path d="M 183 203 L 195 210 L 182 222 L 170 214 Z" fill="#FCF7EB" />
          <ellipse cx="192" cy="212" rx="9" ry="7.5" fill="url(#eldSkin)" stroke="#BD8960" strokeWidth="1.2" />

          {holding === "scroll" && (
            <g transform="translate(178, 176) rotate(10)">
              <rect x="0" y="0" width="38" height="56" rx="4" fill="#FFFBF0" stroke="#C58318" strokeWidth="2.2" />
              <line x1="8" y1="14" x2="30" y2="14" stroke="#6E5238" strokeWidth="2.2" />
              <line x1="8" y1="25" x2="30" y2="25" stroke="#6E5238" strokeWidth="2.2" />
              <line x1="8" y1="36" x2="24" y2="36" stroke="#6E5238" strokeWidth="2.2" />
              <circle cx="28" cy="44" r="5" fill="#C43223" />
              <ellipse cx="6" cy="36" rx="6" ry="4" fill="url(#eldSkin)" stroke="#BD8960" strokeWidth="1" />
            </g>
          )}
          {holding === "cane" && (
            <g>
              <path
                d="M 188 206 Q 204 202 206 218 L 214 380"
                stroke="#7E5528"
                strokeWidth="6.5"
                fill="none"
                strokeLinecap="round"
              />
              <ellipse cx="192" cy="210" rx="8" ry="6" fill="url(#eldSkin)" stroke="#BD8960" strokeWidth="1.1" />
            </g>
          )}
          {holding === "fan" && (
            <g transform="translate(190, 210)">
              <path d="M 0 0 L -28 -50 A 52 52 0 0 1 36 -42 Z" fill="#FFF9EA" stroke="#C58318" strokeWidth="2.2" />
              <path d="M 0 0 L -12 -48 M 0 0 L 6 -48 M 0 0 L 22 -42" stroke="#DFAB47" strokeWidth="1.3" opacity="0.75" />
              <circle cx="0" cy="0" r="3.5" fill="#7E5528" />
            </g>
          )}
        </g>

        {/* Sculpted Wise Elder Face */}
        <rect x="106" y="108" width="18" height="20" rx="7" fill="#D9A880" />
        <ellipse cx="92" cy="92" rx="5" ry="8.5" fill="#EBBF98" stroke="#BD8960" strokeWidth="1.1" />
        <ellipse cx="138" cy="92" rx="5" ry="8.5" fill="#EBBF98" stroke="#BD8960" strokeWidth="1.1" />
        <path
          d="M 94 74 Q 94 114 115 118 Q 136 114 136 74 Q 136 58 115 58 Q 94 58 94 74 Z"
          fill="url(#eldSkin)"
          stroke="#BD8960"
          strokeWidth="1.3"
        />
        {/* Soft warm cheeks */}
        <ellipse cx="103" cy="97" rx="5.5" ry="3" fill="#E58872" opacity="0.22" />
        <ellipse cx="127" cy="97" rx="5.5" ry="3" fill="#E58872" opacity="0.22" />
        {/* Silvery eyebrows */}
        <path d="M 101 82 Q 107 79 112 83 M 118 83 Q 123 79 129 82" stroke="#F8F4EC" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        {blink ? (
          <>
            <path d="M 102 89 Q 106 91 110 89" stroke="#241914" strokeWidth="2" fill="none" />
            <path d="M 120 89 Q 124 91 128 89" stroke="#241914" strokeWidth="2" fill="none" />
          </>
        ) : (
          <>
            <circle cx="106" cy="89" r="3.1" fill="#231811" />
            <circle cx="107.1" cy="87.8" r="1.1" fill="#FFF" />
            <circle cx="124" cy="89" r="3.1" fill="#231811" />
            <circle cx="125.1" cy="87.8" r="1.1" fill="#FFF" />
          </>
        )}
        <path d="M 115 88 L 113.8 96 L 117 97" stroke="#C28E66" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        {/* Layered Flowing Silky White Beard */}
        <path d="M 103 104 Q 115 99.5 127 104" stroke="#FAF6EE" strokeWidth="3.4" fill="none" strokeLinecap="round" />
        <path d="M 101 107 Q 115 158 129 107 Q 115 117 101 107 Z" fill="#FAF6EE" stroke="#DDD4C3" strokeWidth="1.2" />
        <path d="M 111 114 Q 115 138 119 114" fill="none" stroke="#E4DCCB" strokeWidth="1.2" />

        {/* Multi-fold Black Silk Turban (Khăn đóng chữ nhân) */}
        <path d="M 88 76 Q 115 47 142 76 Q 115 68 88 76 Z" fill="#1F1A17" stroke="#4D423A" strokeWidth="1.4" />
        <path d="M 92 67 Q 115 54 138 67" fill="none" stroke="#3D332C" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M 96 60 Q 115 50 134 60" fill="none" stroke="#52453C" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** 4. Lý Trưởng / Xã Trưởng — Warm earth-brown áo ngũ thân, wooden seal (Mộc triện) held in sculpted hands, natural expression. */
export const VillageChiefCharacter: React.FC<{
  scale?: number;
  stressed?: boolean;
}> = ({ scale = 1, stressed = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shiver = stressed ? Math.sin(t * 8.5) * 1.5 : Math.sin(t * 2) * 1.2;
  const sweatY = (t * 24) % 20;
  const blink = useBlink(frame, 88);

  return (
    <svg width={215 * scale} height={385 * scale} viewBox="0 0 215 385" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="chiefRobe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7C6047" />
          <stop offset="55%" stopColor="#5D4633" />
          <stop offset="100%" stopColor="#413022" />
        </linearGradient>
        <linearGradient id="chiefSkin" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#F9DEC2" />
          <stop offset="100%" stopColor="#DDA980" />
        </linearGradient>
      </defs>

      <ellipse cx="107" cy="368" rx="48" ry="9.5" fill="rgba(56,38,22,0.2)" />

      <g transform={`translate(${shiver}, 0)`}>
        {/* Trousers & Sandals */}
        <path d="M 81 312 L 77 362 L 102 362 L 104 312 Z" fill="#FBF4E5" stroke="#D1C2A3" strokeWidth="1.4" />
        <path d="M 110 312 L 112 362 L 137 362 L 133 312 Z" fill="#FBF4E5" stroke="#D1C2A3" strokeWidth="1.4" />
        <ellipse cx="89" cy="366" rx="14" ry="4.5" fill="#4A321F" />
        <ellipse cx="125" cy="366" rx="14" ry="4.5" fill="#4A321F" />

        {/* Earth-Brown Áo Ngũ Thân */}
        <path
          d="M 74 128 Q 62 222 58 328 L 156 328 Q 152 222 140 128 Z"
          fill="url(#chiefRobe)"
          stroke="#36261A"
          strokeWidth="2"
        />
        <path d="M 80 140 Q 70 226 66 324 L 77 324 Q 80 228 88 142 Z" fill="rgba(255,240,218,0.12)" />
        <path d="M 107 128 Q 134 156 138 206 L 146 328" fill="none" stroke="#E2B252" strokeWidth="2" />
        <path d="M 94 123 L 120 123 L 123 135 Q 107 141 91 135 Z" fill="#4E3A2A" stroke="#E2B252" strokeWidth="1.4" />

        {/* Arms + White Cuffs + Sculpted Hands Holding Mộc Triện */}
        <path d="M 74 138 Q 48 182 78 214 L 90 198 Z" fill="#5D4633" stroke="#36261A" strokeWidth="1.6" />
        <path d="M 140 138 Q 166 182 136 214 L 124 198 Z" fill="#5D4633" stroke="#36261A" strokeWidth="1.6" />
        {/* Wooden Seal Box (Mộc triện) with crimson ribbon */}
        <rect x="82" y="182" width="50" height="46" rx="7" fill="#FFFBF0" stroke="#C58318" strokeWidth="2.8" />
        <rect x="87" y="187" width="40" height="36" rx="4" fill="none" stroke="#DFB15B" strokeWidth="1" />
        <text x="107" y="211" textAnchor="middle" fill="#C43223" fontSize="13.5" fontWeight="900">
          TRIỆN
        </text>
        {/* Hands gripping sides of Mộc Triện */}
        <ellipse cx="81" cy="206" rx="7" ry="6" fill="url(#chiefSkin)" stroke="#BD8960" strokeWidth="1.1" />
        <ellipse cx="133" cy="206" rx="7" ry="6" fill="url(#chiefSkin)" stroke="#BD8960" strokeWidth="1.1" />

        {/* Head */}
        <rect x="98" y="106" width="18" height="22" rx="7" fill="#D9A880" />
        <ellipse cx="86" cy="90" rx="4.8" ry="8" fill="#EBBF98" stroke="#BD8960" strokeWidth="1.1" />
        <ellipse cx="128" cy="90" rx="4.8" ry="8" fill="#EBBF98" stroke="#BD8960" strokeWidth="1.1" />
        <path
          d="M 88 74 Q 88 112 107 116 Q 126 112 126 74 Q 126 58 107 58 Q 88 58 88 74 Z"
          fill="url(#chiefSkin)"
          stroke="#BD8960"
          strokeWidth="1.3"
        />
        <ellipse cx="96" cy="96" rx="5" ry="2.8" fill="#E58872" opacity="0.22" />
        <ellipse cx="118" cy="96" rx="5" ry="2.8" fill="#E58872" opacity="0.22" />

        {blink ? (
          <>
            <path d="M 95 88 Q 99 90 103 88" stroke="#241914" strokeWidth="2" fill="none" />
            <path d="M 111 88 Q 115 90 119 88" stroke="#241914" strokeWidth="2" fill="none" />
          </>
        ) : (
          <>
            <circle cx="99" cy="88" r="2.9" fill="#231811" />
            <circle cx="100" cy="87" r="1" fill="#FFF" />
            <circle cx="115" cy="88" r="2.9" fill="#231811" />
            <circle cx="116" cy="87" r="1" fill="#FFF" />
          </>
        )}
        <path
          d={stressed ? "M 94 82 Q 99 79 103 78 M 111 78 Q 115 79 120 82" : "M 94 80 Q 99 78 103 80 M 111 80 Q 115 78 120 80"}
          stroke="#241914"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M 107 87 L 106 94 L 109 95" stroke="#C28E66" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path
          d={stressed ? "M 99 103 Q 107 98.5 115 103" : "M 99 101 Q 107 105 115 101"}
          stroke="#7A4B2E"
          strokeWidth="2.1"
          fill="none"
          strokeLinecap="round"
        />

        {/* Subtle animated sweat drop on temple when stressed */}
        {stressed && (
          <path
            d={`M 121 ${72 + sweatY * 0.6} Q 124.5 ${79 + sweatY * 0.6} 121 ${82 + sweatY * 0.6} Q 117.5 ${79 + sweatY * 0.6} 121 ${72 + sweatY * 0.6} Z`}
            fill="#69BBE3"
            opacity={0.85 * (1 - sweatY / 20)}
          />
        )}

        {/* Neat Silk Turban (Khăn xếp) */}
        <path d="M 83 74 Q 107 50 131 74 Q 107 67 83 74 Z" fill="#241C18" stroke="#5A4B3F" strokeWidth="1.4" />
        <path d="M 88 66 Q 107 55 126 66" fill="none" stroke="#42362D" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/**
 * 5. Nông Dân / Tuần Phiên / Phụ Nữ Xưa / Dân Ngụ Cư
 * COMPLETELY REDESIGNED for cohesive editorial beauty:
 *  - Natural oval face with ears, hair peeking under the nón lá, gentle smile & eyes (nón lá sits cleanly above brow!)
 *  - Delicate thin silk quai nón chin strap
 *  - Tailored áo cánh nâu / áo tứ thân with collar, folded sleeves, visible forearms & hands
 *  - Natural wide traditional trousers (quần ống rộng) & sandals — NO stick-figure rectangles!
 *  - Rich harvested golden rice sheaf, glowing lantern, bamboo shoulder pole & baskets
 */
export const VillagerCharacter: React.FC<{
  variant: "farmer" | "patrol" | "woman" | "migrant";
  scale?: number;
  flip?: boolean;
}> = ({ variant, scale = 1, flip = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const sway = Math.sin(t * 2.2) * 1.4;
  const breath = Math.sin(t * 2.0 + 0.6) * 1.3;
  const blink = useBlink(frame, 105);

  const tunicTop =
    variant === "woman"
      ? "#B85E45"
      : variant === "patrol"
      ? "#3E7554"
      : variant === "migrant"
      ? "#8B7157"
      : "#A47247";
  const tunicBot =
    variant === "woman"
      ? "#8A3F2B"
      : variant === "patrol"
      ? "#28523A"
      : variant === "migrant"
      ? "#66513D"
      : "#784F2D";

  return (
    <svg
      width={215 * scale}
      height={375 * scale}
      viewBox="0 0 215 375"
      style={{
        transform: flip ? "scaleX(-1)" : undefined,
        overflow: "visible",
      }}
    >
      <defs>
        <linearGradient id={`vilTunic-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={tunicTop} />
          <stop offset="100%" stopColor={tunicBot} />
        </linearGradient>
        <linearGradient id="vilSkin" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#F9DFC3" />
          <stop offset="100%" stopColor="#DFB088" />
        </linearGradient>
        <linearGradient id="nonLaGrad" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FDF0C9" />
          <stop offset="65%" stopColor="#EDD194" />
          <stop offset="100%" stopColor="#D4AE62" />
        </linearGradient>
      </defs>

      {/* Soft sunlit ground shadow */}
      <ellipse cx="107" cy="358" rx="48" ry="10" fill="rgba(56,38,22,0.2)" />

      <g transform={`translate(0, ${breath})`}>
        {/* Lower Garment: Pleated Váy Đụp (woman) OR Wide Relaxed Traditional Trousers */}
        {variant === "woman" ? (
          <g>
            <path
              d="M 76 232 Q 66 294 60 352 L 154 352 Q 148 294 138 232 Z"
              fill="#2E2521"
              stroke="#4D3E36"
              strokeWidth="1.6"
            />
            <path d="M 92 238 L 84 350 M 122 238 L 130 350" stroke="#453830" strokeWidth="1.3" opacity="0.6" />
            <ellipse cx="90" cy="355" rx="12" ry="4" fill="#634229" />
            <ellipse cx="124" cy="355" rx="12" ry="4" fill="#634229" />
          </g>
        ) : (
          <g>
            {/* Relaxed wide traditional dark brown trousers (Quần nâu ống rộng) */}
            <path
              d={`M 78 232 Q 73 292 ${74 - sway * 0.4} 348 L ${102 - sway * 0.4} 348 Q 105 292 106 238 Z`}
              fill="#46372C"
              stroke="#2E231C"
              strokeWidth="1.5"
            />
            <path
              d={`M 108 238 Q 109 292 ${112 + sway * 0.4} 348 L ${140 + sway * 0.4} 348 Q 141 292 136 232 Z`}
              fill="#3D3026"
              stroke="#2E231C"
              strokeWidth="1.5"
            />
            {/* Sandals & feet */}
            <ellipse cx={88 - sway * 0.4} cy="354" rx="14" ry="4.5" fill="#7D5836" stroke="#4D341E" strokeWidth="1" />
            <ellipse cx={126 + sway * 0.4} cy="354" rx="14" ry="4.5" fill="#7D5836" stroke="#4D341E" strokeWidth="1" />
          </g>
        )}

        {/* Traditional Tailored Tunic (Áo Cánh Nâu / Áo Tứ Thân) */}
        <path
          d="M 76 130 Q 67 186 64 242 L 150 242 Q 147 186 138 130 Z"
          fill={`url(#vilTunic-${variant})`}
          stroke="#4F3520"
          strokeWidth="1.8"
        />
        {/* Sunlit highlight along left side of tunic */}
        <path d="M 82 138 Q 74 186 71 238 L 83 238 Q 85 186 91 140 Z" fill="rgba(255,244,224,0.16)" />

        {/* Collar, Placket & Waist Sash */}
        {variant === "woman" ? (
          <>
            {/* Vermilion Yếm Đào & Jade Green Silk Sash */}
            <path d="M 92 130 L 107 172 L 122 130 Z" fill="#DB4434" stroke="#F4CD73" strokeWidth="1.4" />
            <rect x="68" y="218" width="78" height="12" rx="4" fill="#3D8A62" stroke="#255B3E" strokeWidth="1.2" />
            <path d="M 124 230 Q 130 258 128 286" stroke="#3D8A62" strokeWidth="6" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            {/* Standing collar & center button placket */}
            <path d="M 95 127 Q 107 137 119 127" fill="none" stroke="#5E3E24" strokeWidth="2.2" />
            <line x1="107" y1="133" x2="107" y2="238" stroke="#5A3C23" strokeWidth="1.5" opacity="0.65" />
            {[150, 172, 194].map((y) => (
              <circle key={y} cx="107" cy={y} r="2.1" fill="#E8C99B" />
            ))}
            {/* Fabric waist belt (Thắt lưng vải) */}
            <rect
              x="67"
              y="214"
              width="80"
              height="10"
              rx="4"
              fill={variant === "patrol" ? "#C23426" : "#5B4028"}
            />
          </>
        )}

        {/* Arms, Sculpted Hands & Variant Props */}
        {variant === "farmer" && (
          <g>
            {/* Left arm relaxed at side */}
            <path
              d="M 76 138 Q 52 174 56 210 L 72 212 Q 72 182 82 158 Z"
              fill={tunicBot}
              stroke="#4F3520"
              strokeWidth="1.6"
            />
            <ellipse cx="63" cy="214" rx="7" ry="6" fill="url(#vilSkin)" stroke="#BD8960" strokeWidth="1.1" />

            {/* Right arm cradling golden rice sheaf */}
            <path
              d="M 138 138 Q 162 170 156 208 L 138 206 Q 140 178 132 156 Z"
              fill={tunicTop}
              stroke="#4F3520"
              strokeWidth="1.6"
            />
            {/* Lush Harvested Golden Rice Sheaf (Bó lúa chín vàng) */}
            <g transform={`translate(148, 172) rotate(${8 + sway * 1.4})`}>
              {/* Stalks */}
              <path d="M 4 56 Q 10 22 2 -14" stroke="#C59022" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <path d="M 10 56 Q 18 22 14 -18" stroke="#D9A32A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <path d="M 16 56 Q 26 24 28 -12" stroke="#EAB83E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              {/* Drooping ripe rice heads */}
              <path d="M 2 -14 Q -10 -18 -14 -4" stroke="#F0C44A" strokeWidth="5.5" fill="none" strokeLinecap="round" />
              <path d="M 14 -18 Q 22 -28 32 -14" stroke="#F5CE56" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path d="M 28 -12 Q 40 -14 42 4" stroke="#EAB83E" strokeWidth="5.5" fill="none" strokeLinecap="round" />
              {/* Straw tie */}
              <rect x="0" y="24" width="24" height="6" rx="2.5" fill="#9E6A1C" />
            </g>
            {/* Right hand holding sheaf */}
            <ellipse cx="149" cy="206" rx="7.5" ry="6.2" fill="url(#vilSkin)" stroke="#BD8960" strokeWidth="1.1" />
          </g>
        )}

        {variant === "patrol" && (
          <g>
            {/* Bamboo spear */}
            <line x1="160" y1="68" x2="168" y2="352" stroke="#8F6634" strokeWidth="5.5" strokeLinecap="round" />
            <polygon points="160,46 153,74 167,74" fill="#DCE2E6" stroke="#5E6A73" strokeWidth="1.4" />
            {/* Glowing paper patrol lantern */}
            <line x1="56" y1="194" x2="40" y2="194" stroke="#7A5228" strokeWidth="3" />
            <circle cx="40" cy="214" r="24" fill="#FFD575" opacity="0.34" />
            <rect x="31" y="198" width="18" height="28" rx="5" fill="#F4BC4E" stroke="#8C1E14" strokeWidth="2" />
            {/* Sleeves & hands */}
            <path d="M 76 138 Q 52 168 56 200 L 72 198 Z" fill={tunicTop} stroke="#1E4C35" strokeWidth="1.5" />
            <ellipse cx="58" cy="197" rx="7" ry="6" fill="url(#vilSkin)" stroke="#BD8960" strokeWidth="1" />
            <path d="M 138 138 Q 162 168 160 200 L 142 198 Z" fill={tunicTop} stroke="#1E4C35" strokeWidth="1.5" />
            <ellipse cx="162" cy="196" rx="7" ry="6" fill="url(#vilSkin)" stroke="#BD8960" strokeWidth="1" />
          </g>
        )}

        {variant === "migrant" && (
          <g>
            {/* Bamboo Shoulder Pole (Đòn gánh) & Woven Baskets */}
            <g transform={`rotate(${Math.sin(t * 2.4) * 2.2} 107 136)`}>
              <path d="M 18 142 Q 107 122 196 142" stroke="#966A34" strokeWidth="7" fill="none" strokeLinecap="round" />
              <line x1="34" y1="140" x2="34" y2="206" stroke="#AD8F6B" strokeWidth="2.2" />
              <line x1="180" y1="140" x2="180" y2="206" stroke="#AD8F6B" strokeWidth="2.2" />
              <ellipse cx="34" cy="218" rx="23" ry="18" fill="#A8845B" stroke="#61472B" strokeWidth="2" />
              <ellipse cx="180" cy="218" rx="23" ry="18" fill="#A8845B" stroke="#61472B" strokeWidth="2" />
            </g>
            {/* Arms steadying pole */}
            <path d="M 76 140 Q 56 170 68 198 L 80 192 Z" fill={tunicTop} stroke="#4F3520" strokeWidth="1.5" />
            <path d="M 138 138 Q 158 152 150 138 L 136 156 Z" fill={tunicTop} stroke="#4F3520" strokeWidth="1.5" />
            <ellipse cx="148" cy="138" rx="7" ry="6" fill="url(#vilSkin)" stroke="#BD8960" strokeWidth="1" />
          </g>
        )}

        {variant === "woman" && (
          <g>
            <path d="M 76 138 Q 56 178 74 212 L 88 204 Z" fill={tunicTop} stroke="#5E2B1E" strokeWidth="1.5" />
            <path d="M 138 138 Q 158 178 140 212 L 126 204 Z" fill={tunicTop} stroke="#5E2B1E" strokeWidth="1.5" />
            <ellipse cx="82" cy="212" rx="6.5" ry="5.5" fill="url(#vilSkin)" stroke="#BD8960" strokeWidth="1" />
            <ellipse cx="132" cy="212" rx="6.5" ry="5.5" fill="url(#vilSkin)" stroke="#BD8960" strokeWidth="1" />
          </g>
        )}

        {/* Sculpted Natural Head & Friendly Face */}
        <rect x="99" y="109" width="16" height="21" rx="6" fill="#DCAC84" />
        {/* Ears */}
        <ellipse cx="86" cy="92" rx="4.6" ry="7.8" fill="#EBBF98" stroke="#BD8960" strokeWidth="1.1" />
        <ellipse cx="128" cy="92" rx="4.6" ry="7.8" fill="#EBBF98" stroke="#BD8960" strokeWidth="1.1" />
        {/* Oval face */}
        <path
          d="M 88 76 Q 88 113 107 117 Q 126 113 126 76 Q 126 60 107 60 Q 88 60 88 76 Z"
          fill="url(#vilSkin)"
          stroke="#BD8960"
          strokeWidth="1.3"
        />
        {/* Natural dark hair bangs/sides peeking under headwear */}
        <path
          d="M 88 82 Q 89 65 107 64 Q 125 65 126 82 Q 118 72 107 73 Q 96 72 88 82 Z"
          fill="#261C17"
        />
        {/* Soft rosy cheeks */}
        <ellipse cx="96" cy="98" rx="5.2" ry="2.8" fill="#E88974" opacity="0.28" />
        <ellipse cx="118" cy="98" rx="5.2" ry="2.8" fill="#E88974" opacity="0.28" />
        {/* Gentle eyebrows */}
        <path d="M 95 84 Q 99.5 82 103.5 84 M 110.5 84 Q 114.5 82 119 84" stroke="#2C2019" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        {/* Warm eyes with catchlights */}
        {blink ? (
          <>
            <path d="M 96 90 Q 99.5 92 103 90" stroke="#241914" strokeWidth="1.9" fill="none" />
            <path d="M 111 90 Q 114.5 92 118 90" stroke="#241914" strokeWidth="1.9" fill="none" />
          </>
        ) : (
          <>
            <circle cx="99.5" cy="90" r="2.9" fill="#231811" />
            <circle cx="100.5" cy="88.9" r="1" fill="#FFFFFF" />
            <circle cx="114.5" cy="90" r="2.9" fill="#231811" />
            <circle cx="115.5" cy="88.9" r="1" fill="#FFFFFF" />
          </>
        )}
        {/* Subtle nose & warm smile */}
        <path d="M 107 89 L 106 95.5 L 108.5 96.2" stroke="#C28E66" strokeWidth="1.3" fill="none" strokeLinecap="round" />
        <path d="M 101 103 Q 107 107.5 113 103" stroke="#9E5E42" strokeWidth="1.9" fill="none" strokeLinecap="round" />

        {/* Authentic Vietnamese Headwear */}
        {variant === "woman" ? (
          /* Traditional Khăn Mỏ Quạ framing the face cleanly */
          <path
            d="M 83 84 Q 107 52 131 84 L 128 112 Q 124 88 122 76 Q 107 66 92 76 Q 90 88 86 112 Z"
            fill="#231B17"
            stroke="#3F322C"
            strokeWidth="1.2"
          />
        ) : (
          /* Woven Conical Hat (Nón lá) sitting naturally above the forehead with subtle silk chin strap */
          <g>
            {/* Subtle chin strap curving neatly under the chin */}
            <path d="M 90 78 Q 92 116 107 119 Q 122 116 124 78" fill="none" stroke="#C85D4F" strokeWidth="1.4" opacity="0.65" />
            {/* Curved graceful Nón Lá */}
            <path
              d="M 107 31 Q 75 56 44 74 Q 107 81 170 74 Q 139 56 107 31 Z"
              fill="url(#nonLaGrad)"
              stroke="#A87E36"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Delicate palm-leaf horizontal stitching ribs */}
            <path d="M 65 62 Q 107 68 149 62" fill="none" stroke="#C79F56" strokeWidth="1.3" opacity="0.8" />
            <path d="M 84 49 Q 107 54 130 49" fill="none" stroke="#C79F56" strokeWidth="1.2" opacity="0.75" />
            {/* Soft brim shadow */}
            <path d="M 52 75 Q 107 81 162 75" fill="none" stroke="#997230" strokeWidth="1.4" opacity="0.55" />
          </g>
        )}
      </g>
    </svg>
  );
};

/** 6. Cường Hào (18th Century Local Notable) — Imposing dark brocade robe, authentic ancient copper coin pouch (tiền đồng) & red-sealed land deeds. */
export const NotableCharacter: React.FC<{ scale?: number }> = ({
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const loom = 1 + Math.sin(t * 2.0) * 0.018;
  const blink = useBlink(frame, 52);

  return (
    <svg width={260 * scale} height={420 * scale} viewBox="0 0 260 420" style={{ transform: `scale(${loom})`, overflow: "visible" }}>
      <defs>
        <linearGradient id="notBrocade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5C402D" />
          <stop offset="60%" stopColor="#3B271B" />
          <stop offset="100%" stopColor="#24160F" />
        </linearGradient>
        <linearGradient id="notSkin" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#F5D3B4" />
          <stop offset="100%" stopColor="#D6A37C" />
        </linearGradient>
      </defs>

      <ellipse cx="130" cy="402" rx="74" ry="13" fill="rgba(56,38,22,0.24)" />

      {/* Imposing Silk Brocade Robe */}
      <path
        d="M 70 130 Q 44 252 36 388 L 224 388 Q 216 252 190 130 Z"
        fill="url(#notBrocade)"
        stroke="#DFAB47"
        strokeWidth="2.8"
      />
      {/* Gold Chữ Thọ medallion accent */}
      <circle cx="130" cy="214" r="24" fill="none" stroke="#DFAB47" strokeWidth="2.2" opacity="0.6" />
      <circle cx="130" cy="214" r="16" fill="none" stroke="#DFAB47" strokeWidth="1.4" opacity="0.45" />
      <rect x="64" y="256" width="132" height="16" rx="5" fill="#8C1E14" stroke="#DFAB47" strokeWidth="2" />

      {/* Left Arm & Silk Purse with Ancient Copper Coin Emblem (Tiền đồng cổ - tròn ngoài vuông trong) */}
      <path d="M 70 144 Q 36 184 52 232 L 74 226 Z" fill="#4A3222" stroke="#DFAB47" strokeWidth="1.5" />
      <ellipse cx="56" cy="226" rx="9" ry="7.5" fill="url(#notSkin)" stroke="#A67652" strokeWidth="1.1" />
      <circle cx="52" cy="252" r="24" fill="#E6A932" stroke="#7A4C10" strokeWidth="2.4" />
      <circle cx="52" cy="252" r="14" fill="none" stroke="#6B400B" strokeWidth="2.2" />
      <rect x="47" y="247" width="10" height="10" rx="1" fill="#6B400B" />

      {/* Right Arm & Red-Sealed Land Deed Scroll */}
      <path d="M 190 144 Q 224 184 206 232 L 186 226 Z" fill="#4A3222" stroke="#DFAB47" strokeWidth="1.5" />
      <rect x="192" y="188" width="28" height="74" rx="4" fill="#FFFBF2" stroke="#C43223" strokeWidth="2.4" />
      <line x1="199" y1="204" x2="213" y2="204" stroke="#6B4E37" strokeWidth="2" />
      <line x1="199" y1="216" x2="213" y2="216" stroke="#6B4E37" strokeWidth="2" />
      <circle cx="208" cy="242" r="5" fill="#C43223" />
      <ellipse cx="196" cy="228" rx="9" ry="7.5" fill="url(#notSkin)" stroke="#A67652" strokeWidth="1.1" />

      {/* Broad Stern Face */}
      <rect x="118" y="112" width="24" height="22" rx="8" fill="#CE9A73" />
      <ellipse cx="100" cy="94" rx="5.5" ry="9" fill="#E2B28B" stroke="#A67652" strokeWidth="1.2" />
      <ellipse cx="160" cy="94" rx="5.5" ry="9" fill="#E2B28B" stroke="#A67652" strokeWidth="1.2" />
      <path
        d="M 102 74 Q 102 118 130 122 Q 158 118 158 74 Q 158 56 130 56 Q 102 56 102 74 Z"
        fill="url(#notSkin)"
        stroke="#A67652"
        strokeWidth="1.5"
      />
      <path d="M 110 82 L 124 87 M 150 82 L 136 87" stroke="#231811" strokeWidth="3" fill="none" strokeLinecap="round" />
      {blink ? (
        <>
          <line x1="113" y1="92" x2="122" y2="92" stroke="#231811" strokeWidth="2.2" />
          <line x1="138" y1="92" x2="147" y2="92" stroke="#231811" strokeWidth="2.2" />
        </>
      ) : (
        <>
          <circle cx="118" cy="92" r="3.1" fill="#231811" />
          <circle cx="142" cy="92" r="3.1" fill="#231811" />
        </>
      )}
      <path d="M 114 108 Q 130 100 146 108" stroke="#231811" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      {/* Gold-trimmed Silk Khăn Xếp */}
      <path d="M 96 74 Q 130 40 164 74 Q 130 66 96 74 Z" fill="#1C1410" stroke="#DFAB47" strokeWidth="2.4" />
    </svg>
  );
};
