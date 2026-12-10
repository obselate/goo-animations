package Goo.Animations

import Goo
import System
import System.Collections.Generic

internal data struct TimelineStep(DurationMs float64, Action Action?) { }

/// Runs a sequence of timed actions on a cell-owned motion clock.
public sealed class Timeline {
    private let clock Anim[float64]
    private let steps List[TimelineStep]
    private var index int32
    private var revision int32
    private var looping bool
    private var running bool
    private var dispatchingAction bool
    private var finishLoop bool

    /// Gets whether the timeline is currently running.
    public prop IsRunning bool {
        get -> !clock.IsDisposed && running && (clock.IsRunning || dispatchingAction)
    }

    /// Creates a timeline driven by a cell-owned animation clock (pass `Animate(0.0)` from your Cell).
    /// @param clock cell-owned animation driving step timing
    public init(clock Anim[float64]) {
        if clock == nil {
            throw ArgumentNullException("clock")
        }

        this.clock = clock
        clock.Completed += completed
        steps = List[TimelineStep]()
    }

    /// Appends a timed action.
    /// @param durationMs step duration in milliseconds, including zero
    /// @param action action run at the start of the step
    /// @returns this timeline
    public func Run(durationMs float64, action Action) Timeline {
        if action == nil {
            throw ArgumentNullException("action")
        }

        add(durationMs, action)
        return this
    }

    /// Appends a timed action.
    /// @param duration step duration, including zero
    /// @param action action run at the start of the step
    /// @returns this timeline
    public func Run(duration TimeSpan, action Action) Timeline -> Run(duration.TotalMilliseconds, action)

    /// Appends a timed pause.
    /// @param durationMs pause duration in milliseconds, including zero
    /// @returns this timeline
    public func Hold(durationMs float64) Timeline {
        add(durationMs, nil)
        return this
    }

    /// Appends a timed pause.
    /// @param duration pause duration, including zero
    /// @returns this timeline
    public func Hold(duration TimeSpan) Timeline -> Hold(duration.TotalMilliseconds)

    /// Repeats the sequence until stopped. Reduced or disabled motion finishes the current iteration, then stops.
    /// @returns this timeline
    public func Loop() Timeline {
        ensureAlive()
        ensureStopped()
        looping = true
        return this
    }

    /// Starts or restarts the sequence.
    public func Play() {
        ensureAlive()
        if steps.Count == 0 {
            throw InvalidOperationException("A timeline requires at least one step.")
        }

        clock.Snap(0.0)
        index = 0
        finishLoop = false
        running = true
        revision++
        advance(revision)
    }

    /// Stops the sequence.
    public func Stop() {
        running = false
        finishLoop = false
        revision++
        clock.Snap(0.0)
    }

    private func add(durationMs float64, action Action?) {
        ensureAlive()
        ensureStopped()
        if !Double.IsFinite(durationMs) || durationMs < 0.0 {
            throw ArgumentOutOfRangeException("durationMs")
        }

        steps.Add(TimelineStep{DurationMs: durationMs, Action: action})
    }

    private func ensureStopped() {
        if IsRunning {
            throw InvalidOperationException("A running timeline cannot be changed.")
        }
    }

    private func ensureAlive() {
        if clock.IsDisposed {
            throw ObjectDisposedException("Timeline")
        }
    }

    private func completed(reason MotionCompletionReason) {
        if !running {
            return
        }

        if reason != MotionCompletionReason.Finished && looping {
            finishLoop = true
        }

        advance(revision)
    }

    private func advance(expected int32) {
        if !running || expected != revision {
            return
        }
        if clock.IsDisposed {
            running = false
            return
        }
        if index == steps.Count {
            if !looping {
                running = false
                return
            }
            if finishLoop {
                running = false
                finishLoop = false
                return
            }
            index = 0
        }

        let step = steps[index]
        index++
        if let action = step.Action {
            dispatchingAction = true
            try {
                action()
            } catch (error Exception) {
                running = false
                finishLoop = false
                revision++
                clock.Snap(0.0)
                throw error
            } finally {
                dispatchingAction = false
            }
        }
        if !running || expected != revision || clock.IsDisposed {
            if clock.IsDisposed {
                running = false
            }
            return
        }

        clock.Snap(0.0)
        clock.To(1.0, Motion.Tween(step.DurationMs, Easing.Linear))
    }
}
