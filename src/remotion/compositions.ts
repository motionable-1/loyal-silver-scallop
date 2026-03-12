import { Main } from "./compositions/Main";

// Single composition configuration
// Total = 120 + 135 + 135 + 135 + 150 - (4 * 20) + 30 = 625 frames @ 30fps ≈ 20.8s
export const composition = {
  id: "Main",
  component: Main,
  durationInFrames: 625,
  fps: 30,
  width: 1920,
  height: 1080,
};
