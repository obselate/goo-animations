package Goo.Animations

import Goo
import System
import System.Collections.Generic

/// Starts the same transition across animated values at regular intervals.
public shared class Stagger {
    /// Gets the start time of one item in a staggered sequence.
    /// @param index zero-based item index
    /// @param interval delay between adjacent items
    /// @param delay delay before the first item
    /// @returns the item's start time
    public func Offset(index int32, interval TimeSpan, delay TimeSpan = default(TimeSpan)) TimeSpan {
        if index < 0 {
            throw ArgumentOutOfRangeException("index")
        }
        if interval < TimeSpan.Zero {
            throw ArgumentOutOfRangeException("interval")
        }
        if delay < TimeSpan.Zero {
            throw ArgumentOutOfRangeException("delay")
        }

        let totalMs = delay.TotalMilliseconds + float64(index) * interval.TotalMilliseconds
        if !Double.IsFinite(totalMs) {
            throw ArgumentOutOfRangeException("interval")
        }
        return TimeSpan.FromMilliseconds(totalMs)
    }

    /// Animates values toward one target with an increasing delay.
    /// @typeparam T animated value type
    /// @param animations animated values in start order
    /// @param target shared target value
    /// @param factory reusable scalar simulation factory
    /// @param interval delay between adjacent values
    /// @param delay delay before the first value
    public func To[T](
        animations IReadOnlyList[Anim[T]],
        target T,
        factory(float64, float64, float64) -> Simulation,
        interval TimeSpan,
        delay TimeSpan = default(TimeSpan)
    ) {
        if animations == nil {
            throw ArgumentNullException("animations")
        }
        if factory == nil {
            throw ArgumentNullException("factory")
        }

        Offset(Math.Max(0, animations.Count - 1), interval, delay)

        for index in 0 ... animations.Count {
            if animations[index] == nil {
                throw ArgumentNullException("animations")
            }
        }

        for index in 0 ... animations.Count {
            animations[index].To(target, Motion.Delay(Offset(index, interval, delay), factory))
        }
    }

    /// Animates values toward one target with an increasing delay.
    /// @typeparam T animated value type
    /// @param animations animated values in start order
    /// @param target shared target value
    /// @param spec exact-duration motion specification
    /// @param interval delay between adjacent values
    /// @param delay delay before the first value
    public func To[T](
        animations IReadOnlyList[Anim[T]],
        target T,
        spec MotionSpec,
        interval TimeSpan,
        delay TimeSpan = default(TimeSpan)
    ) {
        if spec == nil {
            throw ArgumentNullException("spec")
        }

        To(animations, target, spec.Factory, interval, delay)
    }
}
