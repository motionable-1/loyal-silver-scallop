import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing, Img } from "remotion";
import { FadeInWords, BlurReveal } from "../library/components/text/TextAnimation";
import { Glow } from "../library/components/effects/Glow";
import { ShapeAnimation } from "../library/components/effects/ShapeAnimation";

const CLAUDE_LOGO_URL = "https://api.iconify.design/simple-icons/anthropic.svg?color=%23141413&width=80";
const SPARKLES_URL = "https://api.iconify.design/lucide/sparkles.svg?color=%23C96442&width=40";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo entrance
  const logoScale = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, delay: 5 });
  const logoOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Title entrance
  const titleStart = 18;

  // Tagline entrance
  const taglineStart = 40;
  const taglineOpacity = interpolate(frame, [taglineStart, taglineStart + 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const taglineY = interpolate(frame, [taglineStart, taglineStart + 20], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Accent line
  const lineWidth = interpolate(frame, [12, 35], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Decorative sparkles
  const sparkle1Scale = spring({ frame, fps, config: { damping: 8 }, delay: 30 });
  const sparkle2Scale = spring({ frame, fps, config: { damping: 8 }, delay: 38 });

  // Floating ring decoration
  const ringRotation = frame * 0.8;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Decorative floating ring */}
      <div
        style={{
          position: "absolute",
          right: 160,
          top: 140,
          opacity: interpolate(frame, [25, 45], [0, 0.15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          transform: `rotate(${ringRotation}deg)`,
        }}
      >
        <ShapeAnimation shape="ring" size={200} color="#C96442" strokeWidth={2} animation="breathe" speed={0.5} />
      </div>

      {/* Decorative diamond */}
      <div
        style={{
          position: "absolute",
          left: 120,
          bottom: 180,
          opacity: interpolate(frame, [30, 50], [0, 0.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <ShapeAnimation shape="diamond" size={80} color="#C96442" strokeWidth={1.5} animation="rotate" speed={0.15} />
      </div>

      {/* Main content group */}
      <div
        style={{
          position: "absolute",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        {/* Logo */}
        <Glow color="#C96442" intensity={15} pulsate pulseDuration={3} pulseMin={0.3}>
          <div
            style={{
              transform: `scale(${logoScale})`,
              opacity: logoOpacity,
            }}
          >
            <Img src={CLAUDE_LOGO_URL} width={80} height={80} />
          </div>
        </Glow>

        {/* Accent line */}
        <div
          style={{
            width: lineWidth,
            height: 2,
            backgroundColor: "#C96442",
            borderRadius: 1,
            opacity: 0.6,
          }}
        />

        {/* Title */}
        <FadeInWords
          stagger={0.12}
          duration={0.6}
          ease="power3.out"
          startFrom={titleStart}
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 72,
            fontWeight: 700,
            color: "#141413",
            letterSpacing: "-0.03em",
            textAlign: "center",
            lineHeight: 1.1,
          }}
        >
          Meet Claude
        </FadeInWords>

        {/* Subtitle */}
        <BlurReveal
          stagger={0.03}
          duration={0.5}
          startFrom={titleStart + 10}
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 28,
            fontWeight: 400,
            color: "#C96442",
            letterSpacing: "0.02em",
            textAlign: "center",
          }}
        >
          by Anthropic
        </BlurReveal>

        {/* Tagline */}
        <div
          style={{
            transform: `translateY(${taglineY}px)`,
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 400,
            color: "#141413",
            opacity: taglineOpacity * 0.65,
            textAlign: "center",
            maxWidth: 600,
            lineHeight: 1.5,
            textWrap: "balance",
          }}
        >
          Your thinking partner for big, bold, and bewildering challenges
        </div>
      </div>

      {/* Sparkle decorations */}
      <div
        style={{
          position: "absolute",
          right: 340,
          top: 260,
          transform: `scale(${sparkle1Scale}) rotate(${frame * 1.2}deg)`,
          opacity: sparkle1Scale * 0.7,
        }}
      >
        <Img src={SPARKLES_URL} width={32} height={32} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 380,
          bottom: 260,
          transform: `scale(${sparkle2Scale}) rotate(${-frame * 0.8}deg)`,
          opacity: sparkle2Scale * 0.5,
        }}
      >
        <Img src={SPARKLES_URL} width={24} height={24} />
      </div>
    </AbsoluteFill>
  );
};
