package Goo.Animations

import Goo
import System

/// Creates exact-duration cubic simulation factories.
public shared class Cubic {
    /// Creates a cubic tween that preserves initial velocity and ends at rest.
    /// @param duration duration, including zero
    /// @returns a reusable exact-duration motion specification
    public func Tween(duration TimeSpan) MotionSpec {
        if duration < TimeSpan.Zero {
            throw ArgumentOutOfRangeException("duration")
        }

        let seconds = duration.TotalSeconds
        return MotionSpec(
            duration,
            (start float64, target float64, velocity float64) -> CubicSimulation(start, target, velocity, seconds)
        )
    }
}
