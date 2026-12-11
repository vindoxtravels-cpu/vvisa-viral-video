import React from "react";
import { Composition } from "remotion";
import storyboard from "../../design/storyboard.json";
import { Storyboard, SceneData } from "./Storyboard";

export const FPS = 30;
export const SCENE_FRAMES = 90; // 3 s per scene (BRIEF.md)

export const Root: React.FC = () => (
  <Composition
    id="Storyboard"
    component={Storyboard}
    width={1920}
    height={1080}
    fps={FPS}
    durationInFrames={SCENE_FRAMES * 3}
    defaultProps={{ from: 1, to: 3, scenes: storyboard as SceneData[] }}
    calculateMetadata={({ props }) => ({
      durationInFrames: Math.max(1, (props.to - props.from + 1) * SCENE_FRAMES),
    })}
  />
);
