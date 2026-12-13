import React from "react";
import { Composition } from "remotion";
import { MaruthamLyricVideo } from "./Video";
import { AUDIO_DURATION_SECONDS } from "./lyrics";
import { getTotalFrames } from "./timeline";
import { FPS, HEIGHT, WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="MaruthamLyricVideo"
    component={MaruthamLyricVideo}
    durationInFrames={getTotalFrames(AUDIO_DURATION_SECONDS)}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
