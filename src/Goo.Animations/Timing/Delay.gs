package Goo.Animations

import Goo
import System

/// Creates delayed simulation factories and exact-duration motion specifications.
public shared class Delay {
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
    /// @param delay nonnegative delay
    /// @param spec exact-duration motion specification
    /// @returns a delayed motion specification with the combined duration
    public func By(delay TimeSpan, spec MotionSpec) MotionSpec {
        if delay < TimeSpan.Zero {
            throw ArgumentOutOfRangeException("delay")
        }
        if spec == nil {
            throw ArgumentNullException("spec")
        }

        return MotionSpec(delay + spec.Duration, Motion.Delay(delay, spec.Factory))
    }
}
