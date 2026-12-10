# Goo Animations

Closed-form springs, keyframes, cubic velocity tweens, finite and infinite playback loops, stagger, and timelines for [Goo](https://github.com/obselate/goo) across .NET languages (`C#`, `F#`, `G#`, `Visual Basic`, `PowerShell`).

Goo owns animated values, the clock, and rendering. Goo.Animations provides reusable simulation factories and coordination helpers on top of `Goo.Simulation` and `Goo.Anim<T>`.

## Install

Requires Goo 0.33.1 or later and .NET 10 or .NET 11.

```sh
dotnet add package Goo.Animations --version 0.5.0
```

## Use

C#:

```csharp
using Goo;
using Goo.Animations;

offset.To(220, Spring.Damped(10, 0.5));
opacity.To(1.0, Playback.PingPong(2, Cubic.Tween(TimeSpan.FromMilliseconds(300))));
pulse.To(1.0, Playback.LoopPingPong(Cubic.Tween(900)));

Stagger.To([a, b, c], 1.0, Spring.Critical(), TimeSpan.FromMilliseconds(80));

var timeline = new Timeline(Animate(0.0));
timeline.Run(600, Reveal).Hold(400).Run(400, Settle).Loop().Play();
```

G#:

```gs
import Goo
import Goo.Animations

offset.To(220.0, Spring.Damped(10.0, 0.5))
opacity.To(1.0, Playback.PingPong(2, Cubic.Tween(300.0)))
pulse.To(1.0, Playback.LoopPingPong(Cubic.Tween(900.0)))

Stagger.To(items, 1.0, Spring.Critical(), 80.0)

let timeline = Timeline(Animate(0.0))
timeline.Run(600.0, reveal).Hold(400.0).Run(400.0, settle).Loop().Play()
```

Authored durations, delays, and stagger offsets accept milliseconds or `TimeSpan`. `Simulation.Position(elapsed)` and `Velocity(elapsed)` use seconds. Keyframe `Time` is normalized from zero through one.

Complete examples:

- [Plain Goo](https://github.com/obselate/goo-animations/tree/main/samples/Goo.Animations.QuickStart)
- [Goo.Widgets](https://github.com/obselate/goo-animations/tree/main/samples/Goo.Animations.Widgets)

## Build and test

```sh
dotnet build Goo.Animations.slnx -c Release
dotnet test Goo.Animations.slnx -c Release --no-build
```

## Links

- [API reference](https://github.com/obselate/goo-animations/tree/main/docs/api)
- [Release process](https://github.com/obselate/goo-animations/blob/main/.github/RELEASING.md)
- [Goo documentation](https://github.com/obselate/goo/blob/main/docs/README.md)
