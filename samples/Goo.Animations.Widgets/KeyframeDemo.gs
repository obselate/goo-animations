package Goo.Animations.Widgets

import Goo
import Goo.Animations
import Goo.Widgets
import System

class KeyframeDemo : Cell {
    private let shakeOffset Anim[float64]
    private let shake MotionSpec

    init() {
        shakeOffset = Animate(0.0)
        shake = Keyframes.Offsets(
            TimeSpan.FromMilliseconds(450.0),
            []TimedOffset{
                TimedOffset(0.0, 0.0),
                TimedOffset(0.15, -12.0),
                TimedOffset(0.3, 10.0),
                TimedOffset(0.45, -8.0),
                TimedOffset(0.6, 6.0),
                TimedOffset(0.75, -3.0),
                TimedOffset(1.0, 0.0),
            },
            Easing.EaseInOut
        )
    }

    private func shakeBanner() {
        shakeOffset.To(0.0, shake)
    }

    protected override func Build() Blob -> Column{
        Gap: 12,
        AlignItems: AlignItems.Center,
        Container{
            Width: 360,
            Transform: Transform{TranslateX: shakeOffset.Value},
            Banner{Content: "Invalid value. Check the highlighted field.", Tone: Tone.Danger,},
        },
        ActionButton{Content: "Show invalid action", OnClick: () -> shakeBanner()},
    }
}
