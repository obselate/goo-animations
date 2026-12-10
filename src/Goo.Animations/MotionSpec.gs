package Goo.Animations

import Goo
import System

/// Describes a reusable scalar simulation with an exact duration.
public sealed class MotionSpec {
    private let factory(float64, float64, float64) -> Simulation
    private let durationMs float64

    /// Gets the reusable scalar simulation factory.
    public prop Factory(float64, float64, float64) -> Simulation {
        get -> factory
    }

    /// Gets the exact duration in milliseconds.
    public prop DurationMs float64 {
        get -> durationMs
    }

    /// Gets the exact duration as a TimeSpan.
    public prop Duration TimeSpan {
        get -> TimeSpan.FromMilliseconds(durationMs)
    }

    /// Creates an exact-duration motion specification.
    /// @param durationMs exact duration in milliseconds, including zero
    /// @param factory reusable scalar simulation factory
    public init(durationMs float64, factory(float64, float64, float64) -> Simulation) {
        if !Double.IsFinite(durationMs) || durationMs < 0.0 {
            throw ArgumentOutOfRangeException("durationMs")
        }
        if factory == nil {
            throw ArgumentNullException("factory")
        }

        this.durationMs = durationMs
        this.factory = factory
    }

    /// Creates an exact-duration motion specification.
    /// @param duration exact duration, including zero
    /// @param factory reusable scalar simulation factory
    public init(duration TimeSpan, factory(float64, float64, float64) -> Simulation) {
        let ms = duration.TotalMilliseconds
        if !Double.IsFinite(ms) || ms < 0.0 {
            throw ArgumentOutOfRangeException("duration")
        }
        if factory == nil {
            throw ArgumentNullException("factory")
        }

        this.durationMs = ms
        this.factory = factory
    }

    /// Animates a Goo animation toward a target using this motion specification.
    /// @typeparam T animated value type
    /// @param animation target Goo animation
    /// @param target value to animate toward
    public func ApplyTo[T](animation Anim[T], target T) {
        if animation == nil {
            throw ArgumentNullException("animation")
        }

        animation.To(target, factory)
    }

    /// Converts a MotionSpec into its underlying Goo scalar simulation factory.
    /// @param spec exact-duration motion specification
    /// @returns the underlying scalar simulation factory
    public func operator implicit(spec MotionSpec) Func[float64, float64, float64, Simulation] {
        if spec == nil {
            throw ArgumentNullException("spec")
        }

        return spec.Factory
    }
}

/// Animates toward a target with an exact-duration motion specification.
/// @typeparam T animated value type
/// @param animation target Goo animation
/// @param target value to animate toward
/// @param spec exact-duration motion specification
public func (animation Anim[T]) To[T](target T, spec MotionSpec) {
    if animation == nil {
        throw ArgumentNullException("animation")
    }
    if spec == nil {
        throw ArgumentNullException("spec")
    }

    animation.To(target, spec.Factory)
}
