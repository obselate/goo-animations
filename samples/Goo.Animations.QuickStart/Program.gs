package Goo.Animations.QuickStart

import Goo
import Goo.Animations
import System

class TweenPreview : Cell {
    private let offset Anim[float64]
    private let pulse Anim[float64]
    private let timeline Timeline

    init() {
        offset = Animate(0.0)
        pulse = Animate(0.4)
        timeline = Timeline(Animate(0.0))
        timeline.Run(TimeSpan.FromMilliseconds(350.0), () -> offset.To(220.0, Spring.Damped(12.0, 0.6)))
        timeline.Hold(TimeSpan.FromMilliseconds(250.0))
        timeline.Run(TimeSpan.FromMilliseconds(350.0), () -> offset.To(0.0, Spring.Critical()))
    }

    protected override func Mounted() {
        pulse.To(1.0, Playback.LoopPingPong(Cubic.Tween(TimeSpan.FromMilliseconds(900.0))))
    }

    private func toggle() {
        let target = if offset.Target == 0.0 {
            220.0
        } else {
            0.0
        }
        offset.To(target, Spring.Damped(10.0, 0.5, 0.1, 1.0))
    }

    protected override func Build() Blob -> Column{
        Width: Length.Percent(100),
        Height: Length.Percent(100),
        Padding: 24,
        Gap: 16,
        AlignItems: AlignItems.Center,
        JustifyContent: JustifyContent.Center,
        BackgroundColor: Color.Rgb(20, 24, 33),
        Row{
            Gap: 10,
            AlignItems: AlignItems.Center,
            Container{
                Width: 10,
                Height: 10,
                BorderRadius: 5,
                BackgroundColor: Color.Rgb(52, 211, 153),
                Animated: AnimatedStyle{Opacity: pulse},
            },
            Text{Content: "Goo Animations", FontSize: 24, Color: Color.White},
        },
        Container{
            Width: 300,
            Height: 72,
            Padding: 12,
            BorderRadius: 12,
            BackgroundColor: Color.Rgb(36, 43, 56),
            Overflow: Overflow.Hidden,
            Container{
                Width: 48,
                Height: 48,
                BorderRadius: 24,
                BackgroundColor: Color.Rgb(74, 125, 255),
                Transform: Transform{TranslateX: offset.Value},
            },
        },
        Row{
            Gap: 12,
            Button{
                Padding: 10,
                BorderRadius: 8,
                BackgroundColor: Color.Rgb(74, 125, 255),
                OnClick: () -> toggle(),
                Text{Content: "Move", Color: Color.White},
            },
            Button{
                Padding: 10,
                BorderRadius: 8,
                BackgroundColor: Color.Rgb(44, 52, 68),
                OnClick: () -> timeline.Play(),
                Text{Content: "Run timeline", Color: Color.White},
            },
        },
        Cell.Mount[EntryPreview](),
    }
}

class EntryPreview : Cell {
    private let progress Anim[float64]

    init() {
        progress = Animate(1.0)
    }

    private func toggle() {
        let target = if progress.Target == 0.0 {
            1.0
        } else {
            0.0
        }
        progress.To(target, Cubic.Tween(TimeSpan.FromMilliseconds(220.0)))
    }

    protected override func Build() Blob -> Column{
        Gap: 12,
        AlignItems: AlignItems.Center,
        Container{
            Width: 300,
            Height: 72,
            Padding: 16,
            BorderRadius: 12,
            BackgroundColor: Color.Rgb(44, 52, 68),
            Opacity: progress.Value,
            Transform: Transform{TranslateY: (1.0 - progress.Value) * 16.0},
            Text{Content: "Entry Presentation", Color: Color.White},
        },
        Button{
            Padding: 10,
            BorderRadius: 8,
            BackgroundColor: Color.Rgb(74, 125, 255),
            OnClick: () -> toggle(),
            Text{Content: "Toggle entry", Color: Color.White},
        },
    }
}

func Main() {
    Application.Configure("Goo Animations", "0.5.0", "dev.obselate.gooanimations")
    Application.Run(Window{Title: "Goo Animations", Size: LayoutSize(420, 460), Root: TweenPreview{}})
}
