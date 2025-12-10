import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

interface FadeSlideProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  startFrame?: number;
  durationInFrames?: number;
  slideDistance?: number;
}

/**
 * FadeSlide - Gentle fade combined with subtle slide
 *
 * Content fades in while sliding gently from a direction
 *
 * @param direction - Slide direction: 'up', 'down', 'left', 'right' (default: 'up')
 * @param startFrame - When to start the transition (default: 0)
 * @param durationInFrames - How long the transition lasts (default: 30)
 * @param slideDistance - Distance to slide in pixels (default: 50)
 */
export const FadeSlide: React.FC<FadeSlideProps> = ({
  children,
  direction = 'up',
  startFrame = 0,
  durationInFrames = 30,
  slideDistance = 50,
}) => {
  const frame = useCurrentFrame();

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

  // Smooth easing for fade
  const opacity = interpolate(progress, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Smooth easing for slide (starts at slideDistance, ends at 0)
  const slideAmount = interpolate(progress, [0, 1], [slideDistance, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Calculate transform based on direction
  const getTransform = (): string => {
    switch (direction) {
      case 'up':
        return `translateY(${slideAmount}px)`;
      case 'down':
        return `translateY(-${slideAmount}px)`;
      case 'left':
        return `translateX(${slideAmount}px)`;
      case 'right':
        return `translateX(-${slideAmount}px)`;
      default:
        return 'none';
    }
  };

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: getTransform(),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
