import React, {useState} from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from 'remotion';

interface CircularRevealProps {
  children: React.ReactNode;
  startFrame?: number;
  durationInFrames?: number;
  centerX?: number;
  centerY?: number;
}

/**
 * CircularReveal: Reveals content using an expanding circular mask.
 *
 * How it works:
 * - Uses SVG clipPath to create a circular reveal effect
 * - Circle radius grows from 0 to diagonal distance (covers entire frame)
 * - Center point is customizable for different reveal origins
 *
 * Key concepts:
 * - SVG clipPath for masking
 * - random() for generating unique IDs (prevents conflicts)
 * - Math.sqrt for calculating diagonal distance
 *
 * Example usage:
 * <CircularReveal startFrame={30} centerX={0.5} centerY={0.5}>
 *   <YourContent />
 * </CircularReveal>
 */
export const CircularReveal: React.FC<CircularRevealProps> = ({
  children,
  startFrame = 0,
  durationInFrames = 30,
  centerX = 0.5,
  centerY = 0.5,
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // Generate unique clip path ID
  const [clipId] = useState(() => `circular-reveal-${random(null)}`);

  // Calculate progress
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Calculate center position in pixels
  const cx = width * centerX;
  const cy = height * centerY;

  // Calculate maximum radius (diagonal from center to farthest corner)
  const maxRadius = Math.sqrt(
    Math.max(
      cx ** 2 + cy ** 2,
      (width - cx) ** 2 + cy ** 2,
      cx ** 2 + (height - cy) ** 2,
      (width - cx) ** 2 + (height - cy) ** 2
    )
  );

  // Current radius based on progress
  const radius = progress * maxRadius;

  const clipStyle: React.CSSProperties = {
    clipPath: `url(#${clipId})`,
  };

  return (
    <AbsoluteFill>
      <svg width={width} height={height} style={{position: 'absolute'}}>
        <defs>
          <clipPath id={clipId}>
            <circle cx={cx} cy={cy} r={radius} />
          </clipPath>
        </defs>
      </svg>
      <AbsoluteFill style={clipStyle}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
