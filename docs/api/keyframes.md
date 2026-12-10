# Keyframes API

## `Keyframe`

Source: [`Keyframe.gs`](../../src/Goo.Animations/Keyframes/Keyframe.gs)

Describes one point in an authored scalar animation. `Time` and `Progress` are normalized from zero through one. `Offset` is added to the interpolated value. `Easing` controls the segment from this frame to the next.

- `Keyframe(double time, double progress, double offset = 0.0, Easing easing = Easing.Linear)`

## `TimedOffset`

Source: [`TimedOffset.gs`](../../src/Goo.Animations/Keyframes/TimedOffset.gs)

Describes an additive `Offset` at a normalized `Time` from zero through one.

- `TimedOffset(double time, double offset)`

## `Keyframes`

Source: [`Keyframes.gs`](../../src/Goo.Animations/Keyframes/Keyframes.gs)

Static factory for exact-duration authored scalar animations:

- `Tween(double durationMs, Keyframe[] frames) -> MotionSpec`
- `Tween(TimeSpan duration, Keyframe[] frames) -> MotionSpec`
- `Offsets(double durationMs, TimedOffset[] offsets, Easing easing = Easing.Linear) -> MotionSpec`
- `Offsets(TimeSpan duration, TimedOffset[] offsets, Easing easing = Easing.Linear) -> MotionSpec`
