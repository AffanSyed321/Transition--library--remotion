import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing} from 'remotion';

interface SkewSwipeProps {
  children: React.ReactNode;
  startFrame?: number;
  durationInFrames?: number;
  direction?: 'left' | 'right';
  skewAmount?: number;
  easing?: (t: number) => number;
}

/**
 * SkewSwipe: A dynamic swipe animation with skew transform for a stylized reveal.
 *
 * How it works:
 * - Combines translateX with skewX for a slanted swipe effect
 * - Creates a more dynamic, energetic reveal compared to basic swipe
 * - Skew creates the illusion of speed and motion
 *
 * Key concepts:
 * - skewX() CSS transform creates slanted appearance
 * - Easing functions control acceleration (Easing.bezier, Easing.inOut, etc.)
 * - Combining multiple transforms for complex effects
 *
 * Example usage:
 * <SkewSwipe direction="right" skewAmount={20} easing={Easing.out(Easing.cubic)}>
 *   <YourContent />
 * </SkewSwipe>
 */
export const SkewSwipe: React.FC<SkewSwipeProps> = ({
  children,
  startFrame = 0,
  durationInFrames = 30,
  direction = 'right',
  skewAmount = 15,
  easing = Easing.inOut(Easing.cubic),
}) => {
  const frame = useCurrentFrame();

  // Calculate progress with easing
  const rawProgress = interpolate(
    frame,
    [startFrame, startFrame + durationInFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const progress = easing(rawProgress);

  // Overlay that swipes across
  const overlayTranslateX = direction === 'right'
    ? interpolate(progress, [0, 1], [0, 100])
    : interpolate(progress, [0, 1], [0, -100]);

  // Skew decreases as animation completes
  const skewX = interpolate(progress, [0, 0.5, 1], [0, skewAmount, 0]);

  const overlayStyle: React.CSSProperties = {
    backgroundColor: '#000',
    width: '100%',
    height: '100%',
    transform: `translateX(${overlayTranslateX}%) skewX(${skewX}deg)`,
  };

  return (
    <AbsoluteFill>
      {children}
      <AbsoluteFill style={overlayStyle} />
    </AbsoluteFill>
  );
};
