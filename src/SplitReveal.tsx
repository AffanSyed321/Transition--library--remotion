import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

interface SplitRevealProps {
  children: React.ReactNode;
  direction?: 'vertical' | 'horizontal';
  startFrame?: number;
  durationInFrames?: number;
  backgroundColor?: string;
}

/**
 * SplitReveal - Clean screen split transition
 *
 * Screen splits from center outward, revealing content underneath
 *
 * @param direction - Split direction: 'vertical' (left/right) or 'horizontal' (top/bottom) (default: 'vertical')
 * @param startFrame - When to start the transition (default: 0)
 * @param durationInFrames - How long the transition lasts (default: 30)
 * @param backgroundColor - Color of the split overlay (default: '#000000')
 */
export const SplitReveal: React.FC<SplitRevealProps> = ({
  children,
  direction = 'vertical',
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

  // Calculate how much to reveal (0% = fully covered, 100% = fully revealed)
  const revealPercent = progress * 100;

  if (direction === 'vertical') {
    // Vertical split - left and right panels move outward
    return (
      <AbsoluteFill>
        {/* Content */}
        <AbsoluteFill>{children}</AbsoluteFill>

        {/* Left panel */}
        <div
          style={{
            position: 'absolute',
            backgroundColor,
            transform: `translateX(-${revealPercent}%)`,
            width: '50%',
            height: '100%',
            left: 0,
            top: 0,
            display: progress >= 1 ? 'none' : 'block',
          }}
        />

        {/* Right panel */}
        <div
          style={{
            position: 'absolute',
            backgroundColor,
            transform: `translateX(${revealPercent}%)`,
            width: '50%',
            height: '100%',
            right: 0,
            top: 0,
            display: progress >= 1 ? 'none' : 'block',
          }}
        />
      </AbsoluteFill>
    );
  } else {
    // Horizontal split - top and bottom panels move outward
    return (
      <AbsoluteFill>
        {/* Content */}
        <AbsoluteFill>{children}</AbsoluteFill>

        {/* Top panel */}
        <div
          style={{
            position: 'absolute',
            backgroundColor,
            transform: `translateY(-${revealPercent}%)`,
            width: '100%',
            height: '50%',
            left: 0,
            top: 0,
            display: progress >= 1 ? 'none' : 'block',
          }}
        />

        {/* Bottom panel */}
        <div
          style={{
            position: 'absolute',
            backgroundColor,
            transform: `translateY(${revealPercent}%)`,
            width: '100%',
            height: '50%',
            left: 0,
            bottom: 0,
            display: progress >= 1 ? 'none' : 'block',
          }}
        />
      </AbsoluteFill>
    );
  }
};
