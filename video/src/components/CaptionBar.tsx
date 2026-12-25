import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../theme";

type CaptionBarProps = {
  text: string;
  startSec: number;
  durationSec: number;
};

export const CaptionBar: React.FC<CaptionBarProps> = ({
  text,
  startSec,
  durationSec,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = Math.round(startSec * fps);
  const endFrame = Math.round((startSec + durationSec) * fps);
  const localFrame = frame - startFrame;

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 20, stiffness: 160, mass: 0.7 },
  });

  const exitOpacity = interpolate(
    frame,
    [endFrame, endFrame + Math.round(0.45 * fps)],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  if (frame < startFrame - 2) {
    return null;
  }

  const words = text.split(/\s+/).filter(Boolean);
  const progress = interpolate(
    frame,
    [startFrame, endFrame],
    [0, words.length],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const translateY = interpolate(enter, [0, 1], [22, 0]);
  const containerOpacity = Math.min(enter, exitOpacity);

  return (
    <div
      style={{
        position: "absolute",
        left: 90,
        right: 90,
        bottom: 42,
        display: "flex",
        justifyContent: "center",
        opacity: containerOpacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background:
            "linear-gradient(180deg, rgba(16,12,8,0.84) 0%, rgba(12,9,6,0.92) 100%)",
          border: `1.5px solid rgba(224, 174, 79, 0.42)`,
          borderRadius: 16,
          padding: "16px 34px",
          boxShadow: "0 18px 42px rgba(0, 0, 0, 0.55)",
          maxWidth: 1640,
          textAlign: "center",
          lineHeight: 1.44,
        }}
      >
        <div
          style={{
            fontFamily: THEME.fontBody,
            fontSize: 31,
            fontWeight: 600,
            letterSpacing: "0.01em",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0px 10px",
          }}
        >
          {words.map((word, idx) => {
            const spoken = progress >= idx + 0.2;
            const active = progress >= idx && progress < idx + 1.3;
            return (
              <span
                key={idx}
                style={{
                  color: active
                    ? THEME.goldBright
                    : spoken
                    ? THEME.textLight
                    : "rgba(250, 243, 227, 0.48)",
                  textShadow: active
                    ? "0 0 18px rgba(247, 218, 140, 0.48)"
                    : "0 2px 6px rgba(0,0,0,0.6)",
                  transform: active ? "scale(1.04)" : "scale(1)",
                  display: "inline-block",
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
