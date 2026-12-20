package Goo.Animations.Widgets

import Goo
import Goo.Animations
import Goo.Widgets
import System

class TweenDemo : Cell {
    private let motionProgress Anim[float64]
    private let cubicProgress Anim[float64]

    init() {
        motionProgress = Animate(0.25)
        cubicProgress = Animate(0.25)
    }

    private func toggle() {
        let target = if motionProgress.Target < 0.5 {
            1.0
        } else {
            0.0
        }

        motionProgress.To(target, Motion.Tween(TimeSpan.FromMilliseconds(600.0), Easing.EaseInOut))
        cubicProgress.To(target, Cubic.Tween(TimeSpan.FromMilliseconds(600.0)))
    }

    protected override func Build() Blob -> Column{
        Gap: 12,
        AlignItems: AlignItems.Center,
        Text{Content: "Motion Tween", FontSize: 14, Color: Color.White},
        ProgressBar{
            Value: motionProgress.Value,
            Tone: Tone.Info,
            Style: Style{Width: 360, Height: 12},
            AccessibilityName: "Motion Tween Progress",
        },
        Text{Content: "Cubic Tween", FontSize: 14, Color: Color.White},
        ProgressBar{
            Value: cubicProgress.Value,
            Tone: Tone.Success,
            Style: Style{Width: 360, Height: 12},
            AccessibilityName: "Cubic Progress",
        },
        ActionButton{Content: "Toggle progress", Variant: ButtonVariant.Primary, OnClick: () -> toggle()},
    }
}
