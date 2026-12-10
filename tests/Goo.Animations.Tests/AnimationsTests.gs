package Goo.Animations.Tests

import Goo
import Goo.Animations
import Goo.Embedding
import System
import System.Collections.Generic
import Xunit

internal class HeadlessHost : EmbeddedWindowHost {
    protected override func RequestFrame() { }

    protected override func LoadVulkanLibrary() bool -> throw NotSupportedException()

    protected override func GetVulkanGetInstanceProcAddr() nint -> throw NotSupportedException()

    protected override func UnloadVulkanLibrary() {
        throw NotSupportedException()
    }

    protected override func GetVulkanInstanceExtensions()[]string -> throw NotSupportedException()

    protected override func CreateVulkanSurface(instance nint, out surface uint64) bool {
        surface = 0uL
        throw NotSupportedException()
    }

    protected override func DestroyVulkanSurface(instance nint, surface uint64) {
        throw NotSupportedException()
    }
}

internal class TestClockCell : Cell {
    internal let Clock Anim[float64]
    internal let Items[]Anim[float64]

    init() {
        Clock = Animate(0.0)
        Items = []Anim[float64]{Animate(0.0), Animate(0.0), Animate(0.0)}
    }

    protected override func Build() Blob -> Container{}
}

@CollectionDefinition("HeadlessWindow", DisableParallelization: true)
public class HeadlessWindowCollection { }

@Collection("HeadlessWindow")
public class AnimationsTests {
    @Fact
    public func CubicTweenPreservesInitialVelocityAndHandlesZeroDuration() {
        let spec = Cubic.Tween(TimeSpan.FromMilliseconds(400.0))
        Assert.Equal(400.0, spec.DurationMs)
        Assert.Equal(TimeSpan.FromMilliseconds(400.0), spec.Duration)

        let sim = spec.Factory(0.0, 100.0, 50.0)
        Assert.Equal(0.0, sim.Position(-0.1))
        Assert.Equal(0.0, sim.Position(0.0))
        Assert.Equal(50.0, sim.Velocity(0.0), 6)
        Assert.False(sim.Done(0.2))
        Assert.True(sim.Done(0.4))
        Assert.Equal(100.0, sim.Position(0.4))
        Assert.Equal(0.0, sim.Velocity(0.4))

        let instant = Cubic.Tween(0.0).Factory(0.0, 10.0, 5.0)
        Assert.True(instant.Done(0.0))
        Assert.Equal(10.0, instant.Position(0.0))
        Assert.Equal(0.0, instant.Velocity(0.0))
        Assert.Throws[ArgumentOutOfRangeException](() -> Cubic.Tween(-1.0))
    }

    @Fact
    public func SpringSupportsDefaultsAndAllDampingRegimes() {
        let critical = Spring.Critical()(0.0, 1.0, 0.0)
        Assert.Equal(0.0, critical.Position(0.0), 6)
        Assert.True(critical.Done(2.0))
        Assert.Equal(1.0, critical.Position(2.0))

        let underdamped = Spring.Damped(12.0)(0.0, 1.0, 0.0)
        Assert.True(underdamped.Position(0.3) > 0.0)
        Assert.True(underdamped.Done(4.0))

        let overdamped = Spring.Damped(12.0, 1.6)(0.0, 1.0, 0.0)
        Assert.True(overdamped.Position(0.1) > 0.0 && overdamped.Position(0.1) < 1.0)
        Assert.True(overdamped.Done(5.0))
    }

    @Fact
    public func KeyframesEvaluateSegmentsOffsetsAndZeroDuration() {
        let shake = Keyframes.Offsets(
            400.0,
            []TimedOffset{TimedOffset(0.0, 0.0), TimedOffset(0.5, -10.0), TimedOffset(1.0, 0.0),},
            Easing.Linear
        )
        let sim = shake.Factory(0.0, 0.0, 0.0)
        Assert.Equal(-10.0, sim.Position(0.2), 6)
        Assert.Equal(0.0, sim.Position(0.4), 6)
        Assert.True(sim.Done(0.4))

        let instant = Keyframes.Tween(0.0, []Keyframe{Keyframe(0.0, 0.0), Keyframe(1.0, 1.0)}).Factory(2.0, 8.0, 0.0)
        Assert.True(instant.Done(0.0))
        Assert.Equal(8.0, instant.Position(0.0))
    }

    @Fact
    public func PlaybackRepeatPingPongAndInfiniteLoopContract() {
        let baseSpec = Keyframes.Tween(200.0, []Keyframe{Keyframe(0.0, 0.0), Keyframe(1.0, 1.0)})
        let repeated = Playback.Repeat(3, baseSpec)
        Assert.Equal(600.0, repeated.DurationMs)
        let rSim = repeated.Factory(0.0, 10.0, 0.0)
        Assert.False(rSim.IsInfinite)
        Assert.Equal(5.0, rSim.Position(0.3), 6)
        Assert.True(rSim.Done(0.6))

        let pingPong = Playback.PingPong(1, baseSpec)
        Assert.Equal(600.0, pingPong.DurationMs)
        let pSim = pingPong.Factory(0.0, 10.0, 0.0)
        Assert.Equal(5.0, pSim.Position(0.3), 6)
        Assert.True(pSim.Velocity(0.3) < 0.0)
        Assert.True(pSim.Done(0.6))

        let loopSim = Playback.Loop(baseSpec)(0.0, 10.0, 0.0)
        Assert.True(loopSim.IsInfinite)
        Assert.False(loopSim.Done(100.0))
        Assert.Equal(5.0, loopSim.Position(0.5), 6)

        let loopPingSim = Playback.LoopPingPong(baseSpec)(0.0, 10.0, 0.0)
        Assert.True(loopPingSim.IsInfinite)
        Assert.False(loopPingSim.Done(100.0))
        Assert.Equal(5.0, loopPingSim.Position(0.3), 6)
        Assert.True(loopPingSim.Velocity(0.3) < 0.0)

        let delayedLoop = Delay.By(100.0, Playback.Loop(baseSpec))(0.0, 10.0, 0.0)
        Assert.True(delayedLoop.IsInfinite)
        Assert.Equal(0.0, delayedLoop.Position(0.05), 6)
        Assert.Equal(5.0, delayedLoop.Position(0.2), 6)

        Assert.Throws[ArgumentOutOfRangeException](() -> Playback.Loop(Cubic.Tween(0.0)))
    }

    @Fact
    public func DelayAndStaggerOffsetContracts() {
        let spec = Delay.By(TimeSpan.FromMilliseconds(150.0), Cubic.Tween(250.0))
        Assert.Equal(400.0, spec.DurationMs)
        let sim = spec.Factory(2.0, 12.0, 0.0)
        Assert.Equal(2.0, sim.Position(0.1))
        Assert.True(sim.Done(0.4))
        Assert.Equal(12.0, sim.Position(0.4))

        Assert.Equal(340.0, Stagger.OffsetMs(2, 120.0, 100.0))
        Assert.Equal(
            TimeSpan.FromMilliseconds(340.0),
            Stagger.Offset(2, TimeSpan.FromMilliseconds(120.0), TimeSpan.FromMilliseconds(100.0))
        )
    }

    @Fact
    public func TimelineRunsStepsStopsAndExitsLoopUnderReducedMotion() {
        using let host = HeadlessHost()
        host.UpdatePreferences(PlatformPreferences{ReducedMotion: true})
        let cell = TestClockCell{}
        let window = Window{Size: LayoutSize(100, 100), Root: cell}
        window.Attach(host)
        host.RenderFrame(0.0)

        var step1 = 0
        var step2 = 0
        let timeline = Timeline(cell.Clock)
        timeline.Run(
            TimeSpan.FromMilliseconds(500.0),
            () -> {
                step1++
            }
        )
        timeline.Hold(TimeSpan.FromMilliseconds(200.0))
        timeline.Run(
            500.0,
            () -> {
                step2++
            }
        )
        timeline.Loop()
        timeline.Play()

        Assert.Equal(1, step1)
        Assert.True(timeline.IsRunning)

        host.RenderFrame(0.0)
        host.RenderFrame(0.016)
        host.RenderFrame(0.016)
        host.RenderFrame(0.016)

        Assert.Equal(1, step1)
        Assert.Equal(1, step2)
        Assert.False(timeline.IsRunning)

        Stagger.To(cell.Items, 1.0, Cubic.Tween(100.0), 50.0)
        Assert.Equal(1.0, cell.Items[2].Target)
    }
}
