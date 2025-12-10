import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {SwipeReveal} from './SwipeReveal';
import {CircularReveal} from './CircularReveal';
import {SkewSwipe} from './SkewSwipe';
import {DiagonalWipe} from './DiagonalWipe';
import {SplitReveal} from './SplitReveal';
import {FadeSlide} from './FadeSlide';

/**
 * Main composition demonstrating all custom animations.
 *
 * This composition shows:
 * 1. SwipeReveal - Swipe-based reveals from different directions
 * 2. CircularReveal - Circular mask reveals
 * 3. SkewSwipe - Skewed dynamic swipes
 * 4. DiagonalWipe - Elegant 45° angled wipes
 * 5. SplitReveal - Clean screen split transitions
 * 6. FadeSlide - Gentle fade with subtle slide
 *
 * Each animation is in its own Sequence for timing control.
 */

interface ShowcaseProps {
  backgroundColor: string;
  swipeColor: string;
  textColor: string;
}

const ExampleCard: React.FC<{
  title: string;
  color: string;
  textColor: string;
}> = ({title, color, textColor}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: color,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        padding: 40,
      }}
    >
      <h1 style={{fontSize: 80, color: textColor, margin: 0}}>{title}</h1>
    </AbsoluteFill>
  );
};

export const CustomAnimationsShowcase: React.FC<ShowcaseProps> = ({
  backgroundColor,
  swipeColor,
  textColor,
}) => {
  const {width, height} = useVideoConfig();

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {/* 1. SwipeReveal - Right swipe */}
      <Sequence durationInFrames={90}>
        <SwipeReveal direction="right" startFrame={0} durationInFrames={30} backgroundColor={swipeColor}>
          <ExampleCard title="Swipe Reveal →" color={backgroundColor} textColor={textColor} />
        </SwipeReveal>
      </Sequence>

      {/* 2. DiagonalWipe - Top-left to bottom-right */}
      <Sequence from={90} durationInFrames={90}>
        <DiagonalWipe direction="top-left" startFrame={0} durationInFrames={30} backgroundColor={swipeColor}>
          <ExampleCard title="Diagonal Wipe ⟍" color={backgroundColor} textColor={textColor} />
        </DiagonalWipe>
      </Sequence>

      {/* 3. CircularReveal - From center */}
      <Sequence from={180} durationInFrames={90}>
        <CircularReveal startFrame={0} durationInFrames={30} centerX={0.5} centerY={0.5}>
          <ExampleCard title="Circular Reveal ○" color={backgroundColor} textColor={textColor} />
        </CircularReveal>
      </Sequence>

      {/* 4. SplitReveal - Vertical split */}
      <Sequence from={270} durationInFrames={90}>
        <SplitReveal direction="vertical" startFrame={0} durationInFrames={30} backgroundColor={swipeColor}>
          <ExampleCard title="Split Reveal ⟷" color={backgroundColor} textColor={textColor} />
        </SplitReveal>
      </Sequence>

      {/* 5. SkewSwipe - Dynamic swipe */}
      <Sequence from={360} durationInFrames={90}>
        <SkewSwipe direction="right" startFrame={0} durationInFrames={30} skewAmount={20}>
          <ExampleCard title="Skew Swipe ⚡" color={backgroundColor} textColor={textColor} />
        </SkewSwipe>
      </Sequence>

      {/* 6. FadeSlide - Gentle entrance */}
      <Sequence from={450} durationInFrames={90}>
        <FadeSlide direction="up" startFrame={0} durationInFrames={30} slideDistance={60}>
          <ExampleCard title="Fade Slide ↑" color={backgroundColor} textColor={textColor} />
        </FadeSlide>
      </Sequence>
    </AbsoluteFill>
  );
};
