# Motion API

## `MotionSpec`

Source: [`MotionSpec.gs`](../../src/Goo.Animations/MotionSpec.gs)

Describes a reusable scalar simulation with an exact duration. Converts implicitly to `Func<double, double, double, Simulation>` for C#, G#, and VB callers.

- `MotionSpec(double durationMs, Func<double, double, double, Simulation> factory)`
- `MotionSpec(TimeSpan duration, Func<double, double, double, Simulation> factory)`
- `DurationMs`: exact duration in milliseconds.
- `Duration`: exact duration as a `TimeSpan`.
- `Factory`: underlying Goo scalar simulation factory.
- `ApplyTo<T>(Anim<T> animation, T target)`: animates `animation` toward `target` using this specification.

## `Anim<T>.To<T>(T target, MotionSpec spec)`

Public extension method animating a Goo `Anim<T>` toward `target` using `spec.Factory`.
