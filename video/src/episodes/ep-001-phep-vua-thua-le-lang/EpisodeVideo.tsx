import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, springTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import audioMeta from "./audioMeta.json";
import { EP001_PALETTE } from "./palette";
import { Scene1Hook } from "./Scene1Hook";
import { Scene2DualMechanism } from "./Scene2DualMechanism";
import { Scene3VillageConvention } from "./Scene3VillageConvention";
import { Scene4LeThanhTong } from "./Scene4LeThanhTong";
import { Scene5MinhMangParadox } from "./Scene5MinhMangParadox";
import { Scene6LandRegisterDuel } from "./Scene6LandRegisterDuel";
import { Scene7DarkSideAndRedLine } from "./Scene7DarkSideAndRedLine";
import { Scene8Outro } from "./Scene8Outro";

export const EP001_FPS = 30;
export const EP001_TRANSITION_FRAMES = 18; // 0.6s smooth transition at 30fps

export const getEp001TotalFrames = (fps: number = EP001_FPS): number => {
  const sum = audioMeta.scenes.reduce(
    (acc, sc) => acc + Math.ceil(sc.totalDurationSec * fps),
    0
  );
  return sum - EP001_TRANSITION_FRAMES * (audioMeta.scenes.length - 1);
};

export const Ep001Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const scenes = audioMeta.scenes;
  const sfx = audioMeta.audioAssets;

  // Gentle BGM envelope: soft fade-in, steady subtle bed, warm fade-out on endplate
  const bgmVolume = interpolate(
    frame,
    [0, 60, durationInFrames - 90, durationInFrames],
    [0, 0.18, 0.18, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const renderSceneContent = (idx: number) => {
    const subs = scenes[idx].subtitles;
    switch (idx) {
      case 0:
        return (
          <>
            <Scene1Hook subtitles={subs} />
            <Sequence from={6} durationInFrames={54}>
              <Audio src={staticFile(sfx.drum)} volume={0.42} />
            </Sequence>
            <Sequence from={Math.round(8.4 * fps)} durationInFrames={20}>
              <Audio src={staticFile(sfx.stamp)} volume={0.5} />
            </Sequence>
          </>
        );
      case 1:
        return (
          <>
            <Scene2DualMechanism subtitles={subs} />
            <Sequence from={Math.round(5.8 * fps)} durationInFrames={24}>
              <Audio src={staticFile(sfx.paper)} volume={0.35} />
            </Sequence>
            <Sequence from={Math.round(40.5 * fps)} durationInFrames={75}>
              <Audio src={staticFile(sfx.bell)} volume={0.32} />
            </Sequence>
          </>
        );
      case 2:
        return (
          <>
            <Scene3VillageConvention subtitles={subs} />
            <Sequence from={Math.round(29.6 * fps)} durationInFrames={24}>
              <Audio src={staticFile(sfx.paper)} volume={0.35} />
            </Sequence>
            <Sequence from={Math.round(55.0 * fps)} durationInFrames={16}>
              <Audio src={staticFile(sfx.woodblock)} volume={0.38} />
            </Sequence>
          </>
        );
      case 3:
        return (
          <>
            <Scene4LeThanhTong subtitles={subs} />
            <Sequence from={Math.round(50.0 * fps)} durationInFrames={20}>
              <Audio src={staticFile(sfx.stamp)} volume={0.48} />
            </Sequence>
          </>
        );
      case 4:
        return (
          <>
            <Scene5MinhMangParadox subtitles={subs} />
            <Sequence from={Math.round(28.5 * fps)} durationInFrames={54}>
              <Audio src={staticFile(sfx.drum)} volume={0.38} />
            </Sequence>
          </>
        );
      case 5:
        return (
          <>
            <Scene6LandRegisterDuel subtitles={subs} />
            <Sequence from={Math.round(54.0 * fps)} durationInFrames={24}>
              <Audio src={staticFile(sfx.paper)} volume={0.36} />
            </Sequence>
          </>
        );
      case 6:
        return (
          <>
            <Scene7DarkSideAndRedLine subtitles={subs} />
            <Sequence from={Math.round(44.0 * fps)} durationInFrames={16}>
              <Audio src={staticFile(sfx.woodblock)} volume={0.42} />
            </Sequence>
            <Sequence from={Math.round(58.0 * fps)} durationInFrames={20}>
              <Audio src={staticFile(sfx.stamp)} volume={0.5} />
            </Sequence>
          </>
        );
      case 7:
      default:
        return (
          <>
            <Scene8Outro subtitles={subs} />
            <Sequence from={Math.round(33.8 * fps)} durationInFrames={75}>
              <Audio src={staticFile(sfx.bell)} volume={0.35} />
            </Sequence>
          </>
        );
    }
  };

  return (
    <AbsoluteFill style={{ backgroundColor: EP001_PALETTE.bgLight }}>
      {/* Continuous pentatonic ambient BGM bed */}
      <Audio src={staticFile(sfx.bgm)} volume={bgmVolume} />

      <TransitionSeries>
        {scenes.map((scene, idx) => {
          const duration = Math.ceil(scene.totalDurationSec * fps);
          const useSlide = idx % 2 === 1;
          return (
            <React.Fragment key={scene.id}>
              <TransitionSeries.Sequence durationInFrames={duration}>
                {renderSceneContent(idx)}
                <Sequence from={Math.round(scene.leadInSec * fps)}>
                  <Audio src={staticFile(scene.audioFile)} volume={1.0} />
                </Sequence>
              </TransitionSeries.Sequence>

              {idx < scenes.length - 1 && (
                <TransitionSeries.Transition
                  presentation={
                    useSlide ? slide({ direction: "from-right" }) : fade()
                  }
                  timing={springTiming({
                    config: { damping: 200 },
                    durationInFrames: EP001_TRANSITION_FRAMES,
                  })}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
