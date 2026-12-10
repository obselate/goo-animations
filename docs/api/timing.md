# Timing API

## `Delay`

Source: [`Delay.gs`](../../src/Goo.Animations/Timing/Delay.gs)

Static helpers that delay scalar simulation factories (delegating to `Goo.Motion.Delay` and preserving `Simulation.IsInfinite`) or `MotionSpec` values (preserving exact combined duration):

- `By(double delayMs, Func<double, double, double, Simulation> factory)`
- `By(TimeSpan delay, Func<double, double, double, Simulation> factory)`
- `By(double delayMs, MotionSpec spec) -> MotionSpec`
- `By(TimeSpan delay, MotionSpec spec) -> MotionSpec`
