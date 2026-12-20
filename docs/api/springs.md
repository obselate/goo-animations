# Springs API

## `Spring`

Source: [`Spring.gs`](../../src/Goo.Animations/Springs/Spring.gs)

Static factory for closed-form damped harmonic spring simulation factories. Sample `Position(elapsed)` and `Velocity(elapsed)` with `TimeSpan` without needing a cell or clock.

- `Critical(double angularFrequency = 18.0, double positionTolerance = 0.001, double velocityTolerance = 0.01)`
- `Damped(double angularFrequency, double dampingRatio = 0.75, double positionTolerance = 0.001, double velocityTolerance = 0.01)`
