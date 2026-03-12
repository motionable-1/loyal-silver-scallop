import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate, Easing, Img } from "remotion";
import { FadeInWords } from "../library/components/text/TextAnimation";
import { Glow } from "../library/components/effects/Glow";
import { ShapeAnimation } from "../library/components/effects/ShapeAnimation";

interface FeatureSceneProps {
  title: string;
  description: string;
  iconUrl: string;
  featureIndex: number;
  accentShape?: "circle" | "hexagon" | "diamond";
}

export const FeatureScene: React.FC<FeatureSceneProps> = ({
  title,
  description,
  iconUrl,
  featureIndex,
  accentShape = "circle",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Feature number
  const numStr = `0${featureIndex + 1}`;

  // Icon entrance with spring
  const iconScale = spring({ frame, fps, config: { damping: 12, stiffness: 120 }, delay: 5 });
  const iconOpacity = interpolate(frame, [5, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Number badge
  const badgeScale = spring({ frame, fps, config: { damping: 15 }, delay: 0 });
  const badgeOpacity = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Accent line
  const lineWidth = interpolate(frame, [8, 30], [0, 80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Description
  const descOpacity = interpolate(frame, [35, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const descY = interpolate(frame, [35, 55], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Decorative shape animation
  const shapeOpacity = interpolate(frame, [20, 40], [0, 0.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      {/* Background accent shape */}
      <div
        style={{
          position: "absolute",
          right: 100,
          top: "50%",
          transform: "translateY(-50%)",
          opacity: shapeOpacity,
        }}
      >
        <ShapeAnimation
          shape={accentShape}
          size={400}
          color="#C96442"
          strokeColor="#C96442"
          strokeWidth={1}
          animation="breathe"
          speed={0.3}
        />
      </div>

      {/* Main content - left aligned layout */}
      <div
        style={{
          position: "absolute",
          left: 140,
          top: "50%",
          transform: "translateY(-50%)",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          maxWidth: 800,
        }}
      >
        {/* Number badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
          }}
        >
          <div
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: "#C96442",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            Feature {numStr}
          </div>
          <div
            style={{
              width: lineWidth,
              height: 1.5,
              backgroundColor: "#C96442",
              opacity: 0.4,
            }}
          />
        </div>

        {/* Icon + Title row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          {/* Animated icon */}
          <Glow color="#C96442" intensity={12} pulsate pulseDuration={2.5} pulseMin={0.4}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 16,
                backgroundColor: "rgba(201,100,66,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${iconScale})`,
                opacity: iconOpacity,
              }}
            >
              <Img src={iconUrl} width={36} height={36} />
            </div>
          </Glow>

          {/* Title */}
          <FadeInWords
            stagger={0.1}
            duration={0.5}
            ease="power3.out"
            startFrom={15}
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: 52,
              fontWeight: 700,
              color: "#141413",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            {title}
          </FadeInWords>
        </div>

        {/* Description */}
        <div
          style={{
            opacity: descOpacity,
            transform: `translateY(${descY}px)`,
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 400,
            color: "rgba(20,20,19,0.6)",
            lineHeight: 1.6,
            maxWidth: 600,
            paddingLeft: 88,
            textWrap: "balance",
          }}
        >
          {description}
        </div>
      </div>
    </AbsoluteFill>
  );
};
