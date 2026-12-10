package Goo.Animations

import Goo
import System

/// Creates delayed simulation factories and exact-duration motion specifications.
public shared class Delay {
    /// Delays an existing scalar simulation factory.
    /// @param delayMs nonnegative delay in milliseconds
    /// @param factory simulation factory wrapped by the delay
    /// @returns a delayed Goo scalar simulation factory
    public func By(delayMs float64, factory(float64, float64, float64) -> Simulation)(
        float64,
        float64,
        float64
    ) -> Simulation -> Motion.Delay(delayMs, factory)

    /// Delays an existing scalar simulation factory.
    /// @param delay nonnegative delay
    /// @param factory simulation factory wrapped by the delay
    /// @returns a delayed Goo scalar simulation factory
    public func By(delay TimeSpan, factory(float64, float64, float64) -> Simulation)(
        float64,
        float64,
        float64
    ) -> Simulation -> Motion.Delay(delay, factory)

    /// Delays an exact-duration motion specification.
    /// @param delayMs nonnegative delay in milliseconds
    /// @param spec exact-duration motion specification
    /// @returns a delayed motion specification with the combined duration
    public func By(delayMs float64, spec MotionSpec) MotionSpec {
        if !Double.IsFinite(delayMs) || delayMs < 0.0 {
            throw ArgumentOutOfRangeException("delayMs")
        }
        if spec == nil {
            throw ArgumentNullException("spec")
        }

        return MotionSpec(delayMs + spec.DurationMs, Motion.Delay(delayMs, spec.Factory))
    }

    /// Delays an exact-duration motion specification.
    /// @param delay nonnegative delay
    /// @param spec exact-duration motion specification
    /// @returns a delayed motion specification with the combined duration
    public func By(delay TimeSpan, spec MotionSpec) MotionSpec -> By(delay.TotalMilliseconds, spec)
}
