import { AbsoluteFill, Sequence, Artifact, useCurrentFrame, useVideoConfig, interpolate, Easing, Audio } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Background } from "./Background";
import { IntroScene } from "./IntroScene";
import { FeatureScene } from "./FeatureScene";
import { CTAScene } from "./CTAScene";
import { blurDissolve } from "../library/components/layout/transitions/presentations/blurDissolve";

const { fontFamily } = loadInter("normal", {
  weights: ["400", "600", "700"],
  subsets: ["latin"],
});

// Asset URLs
const MUSIC_URL = "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/music/1773322528460_cmfsy8a67yw_music_Sophisticated__moder.mp3";
const SFX_WHOOSH = "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/sfx/1773322496880_mwem4pmbevj_sfx_soft_futuristic_UI_whoosh__dig.mp3";
const SFX_CHIME = "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/sfx/1773322501618_9z2etxx0q7c_sfx_gentle_ambient_chime__tech_not.mp3";

// Icon URLs
const ICON_PEN = "https://api.iconify.design/lucide/pen-line.svg?color=%23C96442&width=36";
const ICON_BULB = "https://api.iconify.design/lucide/lightbulb.svg?color=%23C96442&width=36";
const ICON_TRANSFER = "https://api.iconify.design/lucide/arrow-right-left.svg?color=%23C96442&width=36";

// Timeline: 30fps
// Scene durations (in frames):
const TRANSITION_DUR = 20;
const INTRO_DUR = 120;       // 4s
const FEATURE1_DUR = 135;    // 4.5s
const FEATURE2_DUR = 135;    // 4.5s
const FEATURE3_DUR = 135;    // 4.5s
const CTA_DUR = 150;         // 5s
const OUTRO_PAD = 30;        // 1s end padding

// Total = sum(scenes) - sum(transitions) + outro
// 5 scenes, 4 transitions
// 120 + 135 + 135 + 135 + 150 - (4 * 20) + 30 = 625
const TOTAL_FRAMES = INTRO_DUR + FEATURE1_DUR + FEATURE2_DUR + FEATURE3_DUR + CTA_DUR - (4 * TRANSITION_DUR) + OUTRO_PAD;

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Global fade in/out
  const fadeIn = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(frame, [durationInFrames - 30, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ fontFamily, opacity: fadeIn * fadeOut }}>
      {/* Thumbnail artifact */}
      {frame === 0 && (
        <Artifact content={Artifact.Thumbnail} filename="thumbnail.jpeg" />
      )}

      {/* Persistent background */}
      <Background />

      {/* Scene transitions */}
      <TransitionSeries>
        {/* Scene 1: Intro */}
        <TransitionSeries.Sequence durationInFrames={INTRO_DUR}>
          <IntroScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blurDissolve()}
          timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
        />

        {/* Scene 2: Writing Assistance */}
        <TransitionSeries.Sequence durationInFrames={FEATURE1_DUR}>
          <FeatureScene
            title="Intelligent Writing"
            description="Develop your unique voice, refine your style, and craft compelling content. Claude adapts to how you write, not the other way around."
            iconUrl={ICON_PEN}
            featureIndex={0}
            accentShape="circle"
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blurDissolve()}
          timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
        />

        {/* Scene 3: Creative Brainstorming */}
        <TransitionSeries.Sequence durationInFrames={FEATURE2_DUR}>
          <FeatureScene
            title="Creative Brainstorming"
            description="From first spark to polished idea — Claude helps you explore, iterate, and push creative boundaries with structured ideation."
            iconUrl={ICON_BULB}
            featureIndex={1}
            accentShape="hexagon"
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blurDissolve()}
          timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
        />

        {/* Scene 4: Memory Import */}
        <TransitionSeries.Sequence durationInFrames={FEATURE3_DUR}>
          <FeatureScene
            title="Seamless Memory Import"
            description="Bring your context, preferences, and history from other AI providers. Switch to Claude without losing a beat."
            iconUrl={ICON_TRANSFER}
            featureIndex={2}
            accentShape="diamond"
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={blurDissolve()}
          timing={linearTiming({ durationInFrames: TRANSITION_DUR })}
        />

        {/* Scene 5: CTA */}
        <TransitionSeries.Sequence durationInFrames={CTA_DUR + OUTRO_PAD}>
          <CTAScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Background music */}
      <Audio
        src={MUSIC_URL}
        volume={(f) =>
          interpolate(f, [0, 30, TOTAL_FRAMES - 60, TOTAL_FRAMES], [0, 0.25, 0.25, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />

      {/* Transition SFX - scene changes */}
      <Sequence from={INTRO_DUR - TRANSITION_DUR / 2} layout="none">
        <Audio src={SFX_WHOOSH} volume={0.15} />
      </Sequence>
      <Sequence from={INTRO_DUR + FEATURE1_DUR - TRANSITION_DUR - TRANSITION_DUR / 2} layout="none">
        <Audio src={SFX_CHIME} volume={0.12} />
      </Sequence>
      <Sequence from={INTRO_DUR + FEATURE1_DUR + FEATURE2_DUR - 2 * TRANSITION_DUR - TRANSITION_DUR / 2} layout="none">
        <Audio src={SFX_WHOOSH} volume={0.15} />
      </Sequence>
      <Sequence from={INTRO_DUR + FEATURE1_DUR + FEATURE2_DUR + FEATURE3_DUR - 3 * TRANSITION_DUR - TRANSITION_DUR / 2} layout="none">
        <Audio src={SFX_CHIME} volume={0.12} />
      </Sequence>
    </AbsoluteFill>
  );
};
