package Goo.Animations

import Goo
import System

/// Creates exact-duration authored scalar animation factories.
public shared class Keyframes {
    /// Creates a keyframe tween that intentionally ignores incoming velocity.
    /// @param duration total duration, including zero
    /// @param frames ordered authored frames from time zero to one
    /// @returns a reusable exact-duration motion specification
    public func Tween(duration TimeSpan, frames[]Keyframe) MotionSpec {
        if duration < TimeSpan.Zero {
            throw ArgumentOutOfRangeException("duration")
        }
        ArgumentNullException.ThrowIfNull(frames)
        if frames.Length < 2 {
            throw ArgumentException("A keyframe tween requires at least two frames.", "frames")
        }

        let copy = [frames.Length]Keyframe

        for index in 0 ... frames.Length {
            let frame = frames[index]

            if !Double.IsFinite(frame.Time) || !Double.IsFinite(frame.Progress) || !Double.IsFinite(frame.Offset) {
                throw ArgumentOutOfRangeException("frames")
            }
            if frame.Time < 0.0 || frame.Time > 1.0 {
                throw ArgumentOutOfRangeException("frames")
            }
            if index > 0 && frame.Time <= copy[index - 1].Time {
                throw ArgumentException("Keyframe times must be strictly increasing.", "frames")
            }
            Motion.Tween(duration, frame.Easing)

            copy[index] = frame
        }

        let first = copy[0]
        let last = copy[copy.Length - 1]

        if first.Time != 0.0 || first.Progress != 0.0 || first.Offset != 0.0 {
            throw ArgumentException("The first keyframe must describe the exact start.", "frames")
        }
        if last.Time != 1.0 || last.Progress != 1.0 || last.Offset != 0.0 {
            throw ArgumentException("The final keyframe must describe the exact target.", "frames")
        }

        let seconds = duration.TotalSeconds
        return MotionSpec(
            duration,
            (start float64, target float64, velocity float64) -> KeyframeSimulation(start, target, seconds, copy)
        )
    }

    /// Creates an offset animation whose target progress matches authored time.
    /// @param duration total duration, including zero
    /// @param offsets ordered offsets from time zero to one
    /// @param easing easing used by every segment
    /// @returns a reusable exact-duration motion specification
    public func Offsets(duration TimeSpan, offsets[]TimedOffset, easing Easing = Easing.Linear) MotionSpec {
        ArgumentNullException.ThrowIfNull(offsets)

        let frames = [offsets.Length]Keyframe

        for index in 0 ... offsets.Length {
            let offset = offsets[index]
            frames[index] = Keyframe{Time: offset.Time, Progress: offset.Time, Offset: offset.Offset, Easing: easing}
        }

        return Tween(duration, frames)
    }
}
