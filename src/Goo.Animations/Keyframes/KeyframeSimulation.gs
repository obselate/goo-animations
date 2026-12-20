package Goo.Animations

import Goo
import System

internal sealed class KeyframeSimulation : Simulation {
    private let start float64
    private let target float64
    private let duration float64
    private let frames[]Keyframe
    private let simulations[]Simulation

    internal init(start float64, target float64, duration float64, frames[]Keyframe) {
        this.start = start
        this.target = target
        this.duration = duration
        this.frames = frames
        simulations = [frames.Length - 1]Simulation

        for index in 0 ... simulations.Length {
            let first = frames[index]
            let second = frames[index + 1]
            simulations[index] = Motion.Tween(
                TimeSpan.FromSeconds(duration * (second.Time - first.Time)),
                first.Easing
            )(framePosition(first), framePosition(second), 0.0)
        }
    }

    private func framePosition(frame Keyframe) float64 -> start + (target - start) * frame.Progress + frame.Offset

    private func segmentIndex(time float64) int32 {
        var index = 0

        while index < frames.Length - 2 && time >= frames[index + 1].Time {
            index++
        }

        return index
    }

    public override func Position(elapsed TimeSpan) float64 {
        let t = elapsed.TotalSeconds
        if t < 0.0 {
            return start
        }
        if duration <= 0.0 || t >= duration {
            return target
        }

        let time = t / duration
        let index = segmentIndex(time)
        let localTicks = int64(Math.Round((t - duration * frames[index].Time) * float64(TimeSpan.TicksPerSecond)))
        return simulations[index].Position(TimeSpan.FromTicks(localTicks))
    }

    public override func Velocity(elapsed TimeSpan) float64 {
        let t = elapsed.TotalSeconds
        if duration <= 0.0 || t < 0.0 || t >= duration {
            return 0.0
        }

        let time = t / duration
        let index = segmentIndex(time)
        let localTicks = int64(Math.Round((t - duration * frames[index].Time) * float64(TimeSpan.TicksPerSecond)))
        return simulations[index].Velocity(TimeSpan.FromTicks(localTicks))
    }

    public override func Done(elapsed TimeSpan) bool -> elapsed.TotalSeconds >= duration
}
