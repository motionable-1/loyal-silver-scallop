import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing, Img } from "remotion";
import { FadeInChars, FadeInWords } from "../library/components/text/TextAnimation";
import { Glow } from "../library/components/effects/Glow";
import { ShapeAnimation } from "../library/components/effects/ShapeAnimation";

const SPARKLES_URL = "https://api.iconify.design/lucide/sparkles.svg?color=%23FAF9F5&width=28";

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // CTA button entrance
  const btnScale = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, delay: 30 });
  const btnOpacity = interpolate(frame, [30, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // URL text
  const urlOpacity = interpolate(frame, [45, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const urlY = interpolate(frame, [45, 60], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Floating shapes
  const shape1Opacity = interpolate(frame, [20, 40], [0, 0.12], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shape2Opacity = interpolate(frame, [25, 45], [0, 0.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Sparkles on button
  const sparkleOpacity = interpolate(frame, [50, 60], [0, 0.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sparkleRotate = frame * 2;

  return (
    <AbsoluteFill>
      {/* Decorative shapes */}
      <div style={{ position: "absolute", left: 100, top: 150, opacity: shape1Opacity }}>
        <ShapeAnimation shape="hexagon" size={120} color="#C96442" strokeWidth={1.5} animation="rotate" speed={0.2} />
      </div>
      <div style={{ position: "absolute", right: 120, bottom: 200, opacity: shape2Opacity }}>
        <ShapeAnimation shape="ring" size={160} color="#C96442" strokeWidth={1} animation="breathe" speed={0.4} />
      </div>

      {/* Main CTA content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
        }}
      >
        {/* Headline */}
        <FadeInWords
          stagger={0.08}
          duration={0.5}
          ease="power3.out"
          startFrom={5}
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 56,
            fontWeight: 700,
            color: "#141413",
            letterSpacing: "-0.03em",
            textAlign: "center",
            lineHeight: 1.15,
            maxWidth: 800,
            textWrap: "balance",
          }}
        >
          Ready to think bigger?
        </FadeInWords>

        {/* Sub text */}
        <FadeInChars
          stagger={0.02}
          duration={0.4}
          startFrom={20}
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 400,
            color: "rgba(20,20,19,0.55)",
            textAlign: "center",
            maxWidth: 550,
            lineHeight: 1.5,
            textWrap: "balance",
          }}
        >
          Discover what Claude can do for you
        </FadeInChars>

        {/* CTA Button */}
        <Glow color="#C96442" intensity={20} pulsate pulseDuration={2} pulseMin={0.5}>
          <div
            style={{
              transform: `scale(${btnScale})`,
              opacity: btnOpacity,
              backgroundColor: "#C96442",
              color: "#FAF9F5",
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: 20,
              fontWeight: 600,
              padding: "16px 40px",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              gap: 12,
              letterSpacing: "0.01em",
            }}
          >
            Explore Claude
            <div style={{ opacity: sparkleOpacity, transform: `rotate(${sparkleRotate}deg)` }}>
              <Img src={SPARKLES_URL} width={22} height={22} />
            </div>
          </div>
        </Glow>

        {/* URL */}
        <div
          style={{
            opacity: urlOpacity,
            transform: `translateY(${urlY}px)`,
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 16,
            fontWeight: 400,
            color: "rgba(20,20,19,0.4)",
            letterSpacing: "0.02em",
          }}
        >
          claude.com/product/overview
        </div>
      </div>
    </AbsoluteFill>
  );
};
