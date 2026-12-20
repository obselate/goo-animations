package Goo.Animations

import Goo
import System

/// Creates finite and infinite playback decorators for exact-duration simulations.
public shared class Playback {
    private func play(spec MotionSpec, legs int32, alternate bool) MotionSpec {
        let cycleTicks = spec.Duration.Ticks
        if legs > 0 && cycleTicks > Int64.MaxValue / int64(legs) {
            throw ArgumentOutOfRangeException("spec")
        }
        let totalDuration = TimeSpan.FromTicks(cycleTicks * int64(legs))

        return MotionSpec(
            totalDuration,
            (start float64, target float64, velocity float64) -> PlaybackSimulation(
                start,
                target,
                spec.Duration,
                totalDuration,
                legs,
                alternate,
                spec.Factory(start, target, velocity)
            )
        )
    }

    private func loop(spec MotionSpec, alternate bool)(float64, float64, float64) -> Simulation {
        if spec == nil {
            throw ArgumentNullException("spec")
        }
        if spec.Duration <= TimeSpan.Zero {
            throw ArgumentOutOfRangeException("spec", "An infinite loop requires a positive cycle duration.")
        }

        return (start float64, target float64, velocity float64) -> InfinitePlaybackSimulation(
            start,
            spec.Duration,
            alternate,
            spec.Factory(start, target, velocity)
        )
    }

    /// Replays a forward simulation a finite number of times.
    /// @param count total number of forward cycles
    /// @param spec exact-duration motion specification
    /// @returns a reusable motion specification with the combined duration
    public func Repeat(count int32, spec MotionSpec) MotionSpec {
        if spec == nil {
            throw ArgumentNullException("spec")
        }
        if count < 1 {
            throw ArgumentOutOfRangeException("count")
        }
        if count == 1 {
            return spec
        }

        return play(spec, count, false)
    }

    /// Plays forward once, then backward and forward for each round trip.
    /// @param roundTrips number of backward-forward pairs after the initial forward leg
    /// @param spec exact-duration motion specification
    /// @returns a reusable motion specification with the combined duration
    public func PingPong(roundTrips int32, spec MotionSpec) MotionSpec {
        if spec == nil {
            throw ArgumentNullException("spec")
        }
        if roundTrips < 0 || roundTrips > (Int32.MaxValue - 1) / 2 {
            throw ArgumentOutOfRangeException("roundTrips")
        }
        if roundTrips == 0 {
            return spec
        }

        let legs = roundTrips * 2 + 1
        return play(spec, legs, true)
    }

    /// Loops a forward simulation indefinitely with Simulation.IsInfinite enabled.
    /// @param spec positive-duration motion specification
    /// @returns a reusable infinite Goo scalar simulation factory
    public func Loop(spec MotionSpec)(float64, float64, float64) -> Simulation -> loop(spec, false)

    /// Loops a forward-and-backward simulation indefinitely with Simulation.IsInfinite enabled.
    /// @param spec positive-duration motion specification
    /// @returns a reusable infinite Goo scalar simulation factory
    public func LoopPingPong(spec MotionSpec)(float64, float64, float64) -> Simulation -> loop(spec, true)
}
