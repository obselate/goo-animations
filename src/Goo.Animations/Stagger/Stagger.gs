package Goo.Animations

import Goo
import System
import System.Collections.Generic

/// Starts the same transition across animated values at regular intervals.
public shared class Stagger {
    /// Gets the start time of one item in a staggered sequence.
    /// @param index zero-based item index
    /// @param intervalMs delay between adjacent items in milliseconds
    /// @param delayMs delay before the first item in milliseconds
    /// @returns the item's start time in milliseconds
    public func OffsetMs(index int32, intervalMs float64, delayMs float64 = 0.0) float64 {
        if index < 0 {
            throw ArgumentOutOfRangeException("index")
        }
        if !Double.IsFinite(intervalMs) || intervalMs < 0.0 {
            throw ArgumentOutOfRangeException("intervalMs")
        }
        if !Double.IsFinite(delayMs) || delayMs < 0.0 {
            throw ArgumentOutOfRangeException("delayMs")
        }

        let offset = delayMs + float64(index) * intervalMs
        if !Double.IsFinite(offset) {
            throw ArgumentOutOfRangeException("intervalMs")
        }
        return offset
    }

    /// Gets the start time of one item in a staggered sequence.
    /// @param index zero-based item index
    /// @param interval delay between adjacent items
    /// @param delay delay before the first item
    /// @returns the item's start time
    public func Offset(
        index int32,
        interval TimeSpan,
        delay TimeSpan = default(TimeSpan)
    ) TimeSpan -> TimeSpan.FromMilliseconds(OffsetMs(index, interval.TotalMilliseconds, delay.TotalMilliseconds))

    /// Animates values toward one target with an increasing delay.
    /// @typeparam T animated value type
    /// @param animations animated values in start order
    /// @param target shared target value
    /// @param factory reusable scalar simulation factory
    /// @param intervalMs delay between adjacent values in milliseconds
    /// @param delayMs delay before the first value in milliseconds
    public func To[T](
        animations IReadOnlyList[Anim[T]],
        target T,
        factory(float64, float64, float64) -> Simulation,
        intervalMs float64,
        delayMs float64 = 0.0
    ) {
        if animations == nil {
            throw ArgumentNullException("animations")
        }
        if factory == nil {
            throw ArgumentNullException("factory")
        }

        OffsetMs(Math.Max(0, animations.Count - 1), intervalMs, delayMs)

        for index in 0 ... animations.Count {
            if animations[index] == nil {
                throw ArgumentNullException("animations")
            }
        }

        for index in 0 ... animations.Count {
            animations[index].To(target, Motion.Delay(OffsetMs(index, intervalMs, delayMs), factory))
        }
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
        To(animations, target, factory, interval.TotalMilliseconds, delay.TotalMilliseconds)
    }

    /// Animates values toward one target with an increasing delay.
    /// @typeparam T animated value type
    /// @param animations animated values in start order
    /// @param target shared target value
    /// @param spec exact-duration motion specification
    /// @param intervalMs delay between adjacent values in milliseconds
    /// @param delayMs delay before the first value in milliseconds
    public func To[T](
        animations IReadOnlyList[Anim[T]],
        target T,
        spec MotionSpec,
        intervalMs float64,
        delayMs float64 = 0.0
    ) {
        if spec == nil {
            throw ArgumentNullException("spec")
        }

        To(animations, target, spec.Factory, intervalMs, delayMs)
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

        To(animations, target, spec.Factory, interval.TotalMilliseconds, delay.TotalMilliseconds)
    }
}
