# Playback API

## `Playback`

Source: [`Playback.gs`](../../src/Goo.Animations/Playback/Playback.gs)

Static decorators for finite and infinite playback of exact-duration `MotionSpec` animations:

- `Repeat(int count, MotionSpec spec) -> MotionSpec`: replays `spec` forward `count` times.
- `PingPong(int roundTrips, MotionSpec spec) -> MotionSpec`: plays forward once, then backward and forward for each round trip.
- `Loop(MotionSpec spec) -> Func<double, double, double, Simulation>`: loops a positive-duration `spec` indefinitely with `Simulation.IsInfinite = true`.
- `LoopPingPong(MotionSpec spec) -> Func<double, double, double, Simulation>`: loops forward and backward indefinitely with `Simulation.IsInfinite = true`.
