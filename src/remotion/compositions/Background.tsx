import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { Noise } from "../library/components/effects/Noise";
import { LiquidShape } from "../library/components/effects/LiquidShape";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  // Slow gradient rotation
  const gradAngle = interpolate(frame, [0, 900], [135, 225], {
    extrapolateRight: "clamp",
  });

  // Floating blob positions
  const blob1X = 15 + Math.sin(time * 0.3) * 5;
  const blob1Y = 20 + Math.cos(time * 0.25) * 8;
  const blob2X = 75 + Math.sin(time * 0.2 + 1) * 6;
  const blob2Y = 65 + Math.cos(time * 0.35 + 2) * 7;
  const blob3X = 50 + Math.sin(time * 0.15 + 3) * 8;
  const blob3Y = 85 + Math.cos(time * 0.28 + 1) * 5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAF9F5" }}>
      {/* Subtle warm gradient wash */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(${gradAngle}deg, rgba(201,100,66,0.04) 0%, transparent 40%, rgba(201,100,66,0.03) 70%, transparent 100%)`,
        }}
      />

      {/* Ambient floating blobs */}
      <div
        style={{
          position: "absolute",
          left: `${blob1X}%`,
          top: `${blob1Y}%`,
          transform: "translate(-50%, -50%)",
          opacity: 0.08,
        }}
      >
        <LiquidShape
          color="#C96442"
          colorEnd="#E8A87C"
          size={400}
          speed={0.4}
          preset="blob"
          seed="bg1"
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: `${blob2X}%`,
          top: `${blob2Y}%`,
          transform: "translate(-50%, -50%)",
          opacity: 0.06,
        }}
      >
        <LiquidShape
          color="#C96442"
          colorEnd="#D4A88C"
          size={350}
          speed={0.3}
          preset="organic"
          seed="bg2"
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: `${blob3X}%`,
          top: `${blob3Y}%`,
          transform: "translate(-50%, -50%)",
          opacity: 0.05,
        }}
      >
        <LiquidShape
          color="#E8A87C"
          colorEnd="#C96442"
          size={300}
          speed={0.5}
          preset="wave"
          seed="bg3"
        />
      </div>

      {/* Dot grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle, rgba(20,20,19,0.04) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
          opacity: interpolate(frame, [0, 30], [0, 0.6], {
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          }),
        }}
      />

      {/* Film grain */}
      <Noise type="subtle" intensity={0.15} speed={0.5} opacity={0.3} blend="multiply" />
    </AbsoluteFill>
  );
};
