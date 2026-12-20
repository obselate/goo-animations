module Goo.Animations.Interop.FSharp.Tests

open System
open Goo
open Goo.Animations
open Xunit

type FSharpCell() =
    inherit Cell()
    let value = base.Animate(0.0)
    let timeline = Timeline(base.Animate(0.0))

    member _.Value = value
    member _.Timeline = timeline
    override _.Build() : Blob = Container()

[<Fact>]
let ``F# consumes springs keyframes playback stagger and timeline`` () =
    let spec =
        Keyframes.Offsets(
            TimeSpan.FromMilliseconds(200.0),
            [| TimedOffset(0.0, 0.0); TimedOffset(0.5, 4.0); TimedOffset(1.0, 0.0) |],
            Easing.EaseInOut
        )

    let sim = spec.Factory.Invoke(0.0, 0.0, 0.0)
    Assert.True(sim.Done(TimeSpan.FromMilliseconds(200.0)))

    let loop = Playback.Loop(Cubic.Tween(TimeSpan.FromMilliseconds(150.0)))
    Assert.True(loop.Invoke(0.0, 1.0, 0.0).IsInfinite)

    let cell = FSharpCell()
    spec.ApplyTo(cell.Value, 1.0)
    Assert.Equal(1.0, cell.Value.Target)

    Stagger.To([| cell.Value |], 2.0, Spring.Critical(), TimeSpan.FromMilliseconds(60.0))
    Assert.Equal(2.0, cell.Value.Target)
    Assert.False(cell.Timeline.IsRunning)
