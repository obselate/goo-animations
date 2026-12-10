# Timeline API

## `Timeline`

Source: [`Timeline.gs`](../../src/Goo.Animations/Timeline/Timeline.gs)

Runs a sequence of timed actions on a cell-owned motion clock (`Anim<double>`). Pass `Animate(0.0)` from your `Cell`.

```csharp
var timeline = new Timeline(Animate(0.0));
timeline.Run(200, Reveal).Hold(100).Run(200, Settle).Play();
```

Disposing the owning cell stops the timeline: `IsRunning` becomes false and later calls to `Play` throw `ObjectDisposedException`. Under reduced motion or `Motion.TimeScale <= 0`, finite timelines still run every step in order and looping timelines finish their current pass and stop.

- `Timeline(Anim<double> clock)`
- `IsRunning`: whether the timeline is active.
- `Run(double durationMs, Action action) -> Timeline` and `Run(TimeSpan duration, Action action) -> Timeline`
- `Hold(double durationMs) -> Timeline` and `Hold(TimeSpan duration) -> Timeline`
- `Loop() -> Timeline`
- `Play()` and `Stop()`
