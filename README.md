# Remotion Custom Animations Guide

This project demonstrates how to build **fully custom animated elements and transitions** in Remotion from scratch. No pre-made blur/zoom effects - just pure custom animation building.

## Core Concepts

### 1. Frame-Based Animation

Remotion animations are based on **frames**, not time. Use `useCurrentFrame()` to get the current frame number:

```tsx
import {useCurrentFrame} from 'remotion';

const frame = useCurrentFrame();
// frame = 0, 1, 2, 3, ... based on video playback position
```

### 2. Interpolation

The `interpolate()` function maps a value from one range to another:

```tsx
import {interpolate, useCurrentFrame} from 'remotion';

const frame = useCurrentFrame();

// Map frame 0-30 to opacity 0-1
const opacity = interpolate(frame, [0, 30], [0, 1], {
  extrapolateLeft: 'clamp',  // Stay at 0 before frame 0
  extrapolateRight: 'clamp', // Stay at 1 after frame 30
});
```

### 3. Spring Physics

The `spring()` function creates physics-based animations with natural motion:

```tsx
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

const frame = useCurrentFrame();
const {fps} = useVideoConfig();

const value = spring({
  frame,
  fps,
  config: {
    damping: 20,    // Higher = less bounce
    stiffness: 100, // Higher = faster
    mass: 1,        // Higher = slower
  },
});
```

### 4. CSS Transforms

Combine CSS transforms to create complex animations:

```tsx
const style: React.CSSProperties = {
  transform: `translateX(${x}px) rotate(${rotation}deg) scale(${scale})`,
  transformOrigin: 'center center',
};
```

### 5. SVG Masking

Use SVG `clipPath` for custom reveal shapes:

```tsx
<svg>
  <defs>
    <clipPath id="myClip">
      <circle cx={centerX} cy={centerY} r={radius} />
    </clipPath>
  </defs>
</svg>
<div style={{clipPath: 'url(#myClip)'}}>
  {/* Content gets masked */}
</div>
```

## Custom Animation Components

### SwipeReveal

**Purpose:** Reveal content with a directional swipe using an overlay.

**How it works:**
- Colored overlay starts covering the content
- Overlay translates away based on direction
- Uses `interpolate()` to control overlay position

**Key code:**
```tsx
const progress = interpolate(frame, [startFrame, startFrame + duration], [0, 1]);
const transform = `translateX(${progress * 100}%)`;
```

**Use cases:**
- Scene transitions
- Content reveals
- Page swipes

---

### SlideInElement

**Purpose:** Animate elements sliding in from off-screen with physics.

**How it works:**
- Element starts at -100% or 100% position (off-screen)
- `spring()` animates it to 0% (final position)
- Natural bounce/overshoot from physics

**Key code:**
```tsx
const springValue = spring({frame, fps, config: {damping: 20}});
const x = interpolate(springValue, [0, 1], [-100, 0]);
```

**Use cases:**
- Text animations
- Logo reveals
- UI element entrances

---

### CircularReveal

**Purpose:** Reveal content through an expanding circle mask.

**How it works:**
- SVG circle starts at radius 0
- Radius grows to cover entire frame
- Uses `clipPath` to mask content

**Key code:**
```tsx
const maxRadius = Math.sqrt(width ** 2 + height ** 2) / 2;
const radius = progress * maxRadius;
<clipPath><circle r={radius} /></clipPath>
```

**Use cases:**
- Spotlight effects
- Focus reveals
- Transition effects

---

### ScaleRotateElement

**Purpose:** Combine scale and rotation for dynamic entrances.

**How it works:**
- Interpolates both scale (0 to 1) and rotation (0 to 360deg)
- Can use spring or linear interpolation
- Multiple transforms in one string

**Key code:**
```tsx
const scale = interpolate(progress, [0, 1], [0, 1]);
const rotate = interpolate(progress, [0, 1], [0, 360]);
transform: `scale(${scale}) rotate(${rotate}deg)`;
```

**Use cases:**
- Logo animations
- Icon reveals
- Attention-grabbing effects

---

### SkewSwipe

**Purpose:** Dynamic swipe with skew for energetic motion.

**How it works:**
- Combines `translateX` with `skewX`
- Skew peaks at midpoint, returns to 0
- Easing functions control acceleration

**Key code:**
```tsx
const skewX = interpolate(progress, [0, 0.5, 1], [0, 20, 0]);
transform: `translateX(${x}%) skewX(${skewX}deg)`;
```

**Use cases:**
- Fast transitions
- Sports/gaming content
- Dynamic reveals

## Building Your Own Animations

### Step 1: Identify What You Want to Animate

- Position (translateX, translateY)
- Scale
- Rotation
- Opacity
- Color
- Custom SVG shapes

### Step 2: Choose Your Timing

- **Linear:** Use `interpolate()` directly
- **Physics-based:** Use `spring()`
- **Custom easing:** Use `Easing.bezier()` or built-in easings

### Step 3: Map Progress to Values

```tsx
const frame = useCurrentFrame();

// Option 1: Linear interpolation
const value = interpolate(frame, [startFrame, endFrame], [startValue, endValue]);

// Option 2: Spring physics
const value = spring({frame, fps, config: {...}});

// Option 3: Custom easing
const rawProgress = interpolate(frame, [0, 30], [0, 1]);
const easedProgress = Easing.bezier(0.25, 0.1, 0.25, 1)(rawProgress);
```

### Step 4: Apply to CSS or SVG

```tsx
const style: React.CSSProperties = {
  transform: `translateX(${value}px)`,
  opacity: opacity,
  backgroundColor: `rgba(255, 0, 0, ${alpha})`,
};

return <div style={style}>{children}</div>;
```

## Advanced Techniques

### Staggered Animations

Delay multiple elements for cascading effects:

```tsx
{items.map((item, i) => (
  <SlideInElement key={i} delay={i * 5}>
    {item}
  </SlideInElement>
))}
```

### Combining Multiple Transforms

Order matters! Transforms apply right-to-left:

```tsx
// Rotates around center, then moves
transform: `translateX(100px) rotate(45deg)`

// Moves, then rotates around new position
transform: `rotate(45deg) translateX(100px)`
```

### Interpolation with Multiple Keyframes

Create complex animations with multiple stops:

```tsx
const y = interpolate(
  frame,
  [0, 30, 60, 90],
  [0, -100, -50, 0]
);
// Moves up, bounces back slightly, settles
```

### Custom Easing Functions

```tsx
import {Easing} from 'remotion';

// Built-in easings
Easing.bezier(0.25, 0.1, 0.25, 1) // Custom cubic-bezier
Easing.inOut(Easing.cubic)        // Ease in-out
Easing.elastic(1)                 // Elastic bounce
Easing.back(1.5)                  // Overshoot

// Apply to interpolation
const easedProgress = easing(rawProgress);
```

## Running This Project

```bash
cd "/Users/affansyed/Development /remotion-custom-animations"
npm install
npm start
```

Then open http://localhost:3000 to see all animations.

## Creating Reusable Transition Components

All the components in this project are **reusable**. You can:

1. Copy them to your own project
2. Customize props (colors, directions, timing)
3. Combine them for complex effects
4. Build new ones following the same patterns

Example:
```tsx
<SwipeReveal direction="right" backgroundColor="#ff0000">
  <MyContent />
</SwipeReveal>
```

## Next Steps

- Experiment with different spring configs
- Combine multiple animations
- Add SVG path animations
- Create custom easing curves
- Build your own unique effects

The key is understanding: **frame → interpolate → CSS/SVG**
