import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

type SwipeDirection = 'left' | 'right' | 'top' | 'bottom';

interface SwipeRevealProps {
  children: React.ReactNode;
  direction?: SwipeDirection;
  startFrame?: number;
  durationInFrames?: number;
  backgroundColor?: string;
}

/**
 * SwipeReveal: A custom animated element that reveals content with a swipe effect.
 *
 * How it works:
 * - Uses a colored overlay that animates out based on frame progress
 * - The overlay's position is calculated using interpolate() and current frame
 * - Direction determines which way the swipe moves
 *
 * Example usage:
 * <SwipeReveal direction="right" startFrame={30} durationInFrames={30}>
 *   <YourContent />
 * </SwipeReveal>
 */
export const SwipeReveal: React.FC<SwipeRevealProps> = ({
  children,
  direction = 'right',
  startFrame = 0,
  durationInFrames = 30,
  backgroundColor = '#000',
}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // Calculate progress: 0 when fully covering, 1 when fully revealed
  const progress = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Calculate the overlay position based on direction
  const getOverlayTransform = (): string => {
    switch (direction) {
      case 'right':
        // Move from left (0%) to right (100%)
        return `translateX(${progress * 100}%)`;
      case 'left':
        // Move from right (0%) to left (-100%)
        return `translateX(${-progress * 100}%)`;
      case 'bottom':
        // Move from top (0%) to bottom (100%)
        return `translateY(${progress * 100}%)`;
      case 'top':
        // Move from bottom (0%) to top (-100%)
        return `translateY(${-progress * 100}%)`;
    }
  };

  const overlayStyle: React.CSSProperties = {
    backgroundColor,
    width: '100%',
    height: '100%',
    transform: getOverlayTransform(),
  };

  return (
    <AbsoluteFill>
      {children}
      <AbsoluteFill style={overlayStyle} />
    </AbsoluteFill>
  );
};
