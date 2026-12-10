# Tweens API

## `Cubic`

Source: [`Cubic.gs`](../../src/Goo.Animations/Tweens/Cubic.gs)

Static factory for exact-duration Hermite cubic tweens that preserve initial velocity and end at rest:

- `Tween(double durationMs) -> MotionSpec`
- `Tween(TimeSpan duration) -> MotionSpec`
