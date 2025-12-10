import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

interface DiagonalWipeProps {
  children: React.ReactNode;
  direction?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  startFrame?: number;
  durationInFrames?: number;
  backgroundColor?: string;
}

/**
 * DiagonalWipe - Elegant 45° angled wipe transition
 *
 * Creates a smooth diagonal reveal with a clean sweep across the screen
 *
 * @param direction - Which corner to start from (default: 'top-left')
 * @param startFrame - When to start the transition (default: 0)
 * @param durationInFrames - How long the transition lasts (default: 30)
 * @param backgroundColor - Color of the wiping overlay (default: '#000000')
 */
export const DiagonalWipe: React.FC<DiagonalWipeProps> = ({
  children,
  direction = 'top-left',
  startFrame = 0,
  durationInFrames = 30,
  backgroundColor = '#000000',
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // Calculate progress from 0 to 1
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Calculate diagonal distance (corner to corner)
  const diagonalLength = Math.sqrt(width ** 2 + height ** 2);

  // Calculate transform based on direction
  const getTransform = (): string => {
    // Overlay moves diagonally off screen as progress goes from 0 to 1
    const distance = progress * diagonalLength * 1.5;

    switch (direction) {
      case 'top-left':
        // Wipe from top-left to bottom-right
        return `translate(-${distance}px, -${distance}px) rotate(-45deg)`;

      case 'top-right':
        // Wipe from top-right to bottom-left
        return `translate(${distance}px, -${distance}px) rotate(45deg)`;

      case 'bottom-left':
        // Wipe from bottom-left to top-right
        return `translate(-${distance}px, ${distance}px) rotate(45deg)`;

      case 'bottom-right':
        // Wipe from bottom-right to top-left
        return `translate(${distance}px, ${distance}px) rotate(-45deg)`;

      default:
        return 'none';
    }
  };

  return (
    <AbsoluteFill>
      {/* Content */}
      <AbsoluteFill>{children}</AbsoluteFill>

      {/* Diagonal wipe overlay */}
      <AbsoluteFill
        style={{
          overflow: 'hidden',
          display: progress >= 1 ? 'none' : 'block',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: diagonalLength * 2,
            height: diagonalLength * 2,
            backgroundColor,
            top: '50%',
            left: '50%',
            marginLeft: -diagonalLength,
            marginTop: -diagonalLength,
            transform: getTransform(),
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
