import React from "react";
import { Composition } from "remotion";
import "@fontsource/playfair-display/700.css";
import "@fontsource/playfair-display/800.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import { DemoVideo, getDemoTotalFrames } from "./compositions/DemoVideo";
import {
  EP001_FPS,
  Ep001Video,
  getEp001TotalFrames,
} from "./episodes/ep-001-phep-vua-thua-le-lang/EpisodeVideo";

const FPS = 60;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="DemoVideo"
        component={DemoVideo}
        durationInFrames={getDemoTotalFrames(FPS)}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="Ep001PhepVuaThuaLeLang"
        component={Ep001Video}
        durationInFrames={getEp001TotalFrames(EP001_FPS)}
        fps={EP001_FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
