package Goo.Animations

import Goo
import System

internal sealed class PlaybackSimulation : Simulation {
    private let start float64
    private let target float64
    private let cycleDuration TimeSpan
    private let totalDuration TimeSpan
    private let legs int32
    private let pingPong bool
    private let simulation Simulation

    internal init(
        start float64,
        target float64,
        cycleDuration TimeSpan,
        totalDuration TimeSpan,
        legs int32,
        pingPong bool,
        simulation Simulation
    ) {
        if simulation == nil {
            throw InvalidOperationException("motion specification returned nil")
        }

        this.start = start
        this.target = target
        this.cycleDuration = cycleDuration
        this.totalDuration = totalDuration
        this.legs = legs
        this.pingPong = pingPong
        this.simulation = simulation
    }

    private func legIndex(elapsed TimeSpan) int32 {
        let index = elapsed.Ticks / cycleDuration.Ticks

        return if index >= int64(legs) {
            legs - 1
        } else {
            int32(index)
        }
    }

    private func legElapsed(elapsed TimeSpan, index int32) TimeSpan ->
    TimeSpan.FromTicks(elapsed.Ticks - int64(index) * cycleDuration.Ticks)

    private func reversing(index int32) bool -> pingPong && index % 2 == 1

    public override func Position(elapsed TimeSpan) float64 {
        if elapsed < TimeSpan.Zero {
            return start
        }
        if cycleDuration <= TimeSpan.Zero || elapsed >= totalDuration {
            return target
        }

        let index = legIndex(elapsed)
        let localElapsed = legElapsed(elapsed, index)

        if reversing(index) {
            return simulation.Position(cycleDuration - localElapsed)
        }

        return simulation.Position(localElapsed)
    }

    public override func Velocity(elapsed TimeSpan) float64 {
        if cycleDuration <= TimeSpan.Zero || elapsed < TimeSpan.Zero || elapsed >= totalDuration {
            return 0.0
        }

        let index = legIndex(elapsed)
        let localElapsed = legElapsed(elapsed, index)

        if reversing(index) {
            return -simulation.Velocity(cycleDuration - localElapsed)
        }

        return simulation.Velocity(localElapsed)
    }

    public override func Done(elapsed TimeSpan) bool -> elapsed >= totalDuration
}

internal sealed class InfinitePlaybackSimulation : Simulation {
    private let start float64
    private let cycleDuration TimeSpan
    private let pingPong bool
    private let simulation Simulation

    internal init(start float64, cycleDuration TimeSpan, pingPong bool, simulation Simulation) {
        if simulation == nil {
            throw InvalidOperationException("motion specification returned nil")
        }

        this.start = start
        this.cycleDuration = cycleDuration
        this.pingPong = pingPong
        this.simulation = simulation
    }

    public override prop IsInfinite bool {
        get -> true
    }

    public override func Position(elapsed TimeSpan) float64 {
        if elapsed < TimeSpan.Zero {
            return start
        }

        let cycleTicks = cycleDuration.Ticks
        if !pingPong {
            return simulation.Position(TimeSpan.FromTicks(elapsed.Ticks % cycleTicks))
        }

        let periodTicks = cycleTicks * 2L
        let phaseTicks = elapsed.Ticks % periodTicks
        if phaseTicks >= cycleTicks {
            return simulation.Position(TimeSpan.FromTicks(periodTicks - phaseTicks))
        }

        return simulation.Position(TimeSpan.FromTicks(phaseTicks))
    }

    public override func Velocity(elapsed TimeSpan) float64 {
        if elapsed < TimeSpan.Zero {
            return 0.0
        }

        let cycleTicks = cycleDuration.Ticks
        if !pingPong {
            return simulation.Velocity(TimeSpan.FromTicks(elapsed.Ticks % cycleTicks))
        }

        let periodTicks = cycleTicks * 2L
        let phaseTicks = elapsed.Ticks % periodTicks
        if phaseTicks >= cycleTicks {
            return -simulation.Velocity(TimeSpan.FromTicks(periodTicks - phaseTicks))
        }

        return simulation.Velocity(TimeSpan.FromTicks(phaseTicks))
    }

    public override func Done(elapsed TimeSpan) bool -> false
}
