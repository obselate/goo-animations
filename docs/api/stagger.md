# Stagger API

## `Stagger`

Source: [`Stagger.gs`](../../src/Goo.Animations/Stagger/Stagger.gs)

Starts the same transition across `IReadOnlyList<Anim<T>>` at regular intervals.

- `OffsetMs(int index, double intervalMs, double delayMs = 0.0) -> double`
- `Offset(int index, TimeSpan interval, TimeSpan delay = default) -> TimeSpan`
- `To<T>(IReadOnlyList<Anim<T>> animations, T target, Func<double, double, double, Simulation> factory, double intervalMs, double delayMs = 0.0)`
- `To<T>(IReadOnlyList<Anim<T>> animations, T target, Func<double, double, double, Simulation> factory, TimeSpan interval, TimeSpan delay = default)`
- `To<T>(IReadOnlyList<Anim<T>> animations, T target, MotionSpec spec, double intervalMs, double delayMs = 0.0)`
- `To<T>(IReadOnlyList<Anim<T>> animations, T target, MotionSpec spec, TimeSpan interval, TimeSpan delay = default)`
