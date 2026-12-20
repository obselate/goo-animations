package Goo.Animations

import Goo
import System

/// Describes a reusable scalar simulation with an exact duration.
public sealed class MotionSpec {
    private let factory(float64, float64, float64) -> Simulation
    private let duration TimeSpan

    /// Gets the reusable scalar simulation factory.
    public prop Factory(float64, float64, float64) -> Simulation {
        get -> factory
    }

    /// Gets the exact duration.
    public prop Duration TimeSpan {
        get -> duration
    }

    /// Creates an exact-duration motion specification.
    /// @param duration exact duration, including zero
    /// @param factory reusable scalar simulation factory
    public init(duration TimeSpan, factory(float64, float64, float64) -> Simulation) {
        if duration < TimeSpan.Zero {
            throw ArgumentOutOfRangeException("duration")
        }
        if factory == nil {
            throw ArgumentNullException("factory")
        }

        this.duration = duration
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
