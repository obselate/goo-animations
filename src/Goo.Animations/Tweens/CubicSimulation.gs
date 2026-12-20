package Goo.Animations

import Goo
import System

internal sealed class CubicSimulation : Simulation {
    private let start float64
    private let target float64
    private let initialVelocity float64
    private let duration float64

    internal init(start float64, target float64, initialVelocity float64, duration float64) {
        this.start = start
        this.target = target
        this.initialVelocity = initialVelocity
        this.duration = duration
    }

    public override func Position(elapsed TimeSpan) float64 {
        let t = elapsed.TotalSeconds
        if t < 0.0 {
            return start
        }
        if duration <= 0.0 || t >= duration {
            return target
        }

        let u = t / duration
        let uSquared = u * u
        let uCubed = uSquared * u
        let distance = target - start
        let progress = 3.0 * uSquared - 2.0 * uCubed
        let velocityShape = uCubed - 2.0 * uSquared + u

        return start + distance * progress + initialVelocity * duration * velocityShape
    }

    public override func Velocity(elapsed TimeSpan) float64 {
        let t = elapsed.TotalSeconds
        if duration <= 0.0 || t < 0.0 || t >= duration {
            return 0.0
        }

        let u = t / duration
        let uSquared = u * u
        let distance = target - start
        let progressSlope = 6.0 * u - 6.0 * uSquared
        let velocityShapeSlope = 3.0 * uSquared - 4.0 * u + 1.0

        return distance * progressSlope / duration + initialVelocity * velocityShapeSlope
    }

    public override func Done(elapsed TimeSpan) bool -> elapsed.TotalSeconds >= duration
}
