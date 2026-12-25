import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import audioMeta from "../demoAudioMeta.json";
import { LogoIntroScene } from "../scenes/LogoIntroScene";
import { SilkRoadMapScene } from "../scenes/SilkRoadMapScene";
import { TimelineOutroScene } from "../scenes/TimelineOutroScene";

export const TRANSITION_FRAMES = 30; // 0.5s at 60fps

export const getDemoTotalFrames = (fps: number): number => {
  const s = audioMeta.scenes;
  const sum = s.reduce((acc, sc) => acc + Math.ceil(sc.totalDurationSec * fps), 0);
  // Two transitions overlap consecutive scenes
  return sum - TRANSITION_FRAMES * (s.length - 1);
};

export const DemoVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  const [scene1, scene2, scene3] = audioMeta.scenes;

  const s1Frames = Math.ceil(scene1.totalDurationSec * fps);
  const s2Frames = Math.ceil(scene2.totalDurationSec * fps);
  const s3Frames = Math.ceil(scene3.totalDurationSec * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0E0B08" }}>
      <TransitionSeries>
        {/* Scene 1: Logo Intro */}
        <TransitionSeries.Sequence durationInFrames={s1Frames}>
          <LogoIntroScene />
          <Sequence from={Math.round(scene1.leadInSec * fps)}>
            <Audio src={staticFile(scene1.audioFile)} volume={1} />
          </Sequence>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: TRANSITION_FRAMES,
          })}
        />

        {/* Scene 2: Smooth 2D Animated Silk Road Historical Map */}
        <TransitionSeries.Sequence durationInFrames={s2Frames}>
          <SilkRoadMapScene
            caption={scene2.text}
            leadInSec={scene2.leadInSec}
            audioDurationSec={scene2.audioDurationSec}
          />
          <Sequence from={Math.round(scene2.leadInSec * fps)}>
            <Audio src={staticFile(scene2.audioFile)} volume={1} />
          </Sequence>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({
            config: { damping: 200 },
            durationInFrames: TRANSITION_FRAMES,
          })}
        />

        {/* Scene 3: Smooth 2D Animated Timeline & Channel Outro */}
        <TransitionSeries.Sequence durationInFrames={s3Frames}>
          <TimelineOutroScene
            caption={scene3.text}
            leadInSec={scene3.leadInSec}
            audioDurationSec={scene3.audioDurationSec}
          />
          <Sequence from={Math.round(scene3.leadInSec * fps)}>
            <Audio src={staticFile(scene3.audioFile)} volume={1} />
          </Sequence>
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
