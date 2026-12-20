package Goo.Animations.Widgets

import Goo
import Goo.Animations
import Goo.Widgets
import System

class PlaybackDemo : Cell {
    private let repeatPulse Anim[float64]
    private let pingPongOffset Anim[float64]
    private let repeat MotionSpec
    private let pingPong MotionSpec

    init() {
        repeatPulse = Animate(0.0)
        pingPongOffset = Animate(0.0)
        repeat = Playback.Repeat(
            2,
            Keyframes.Offsets(
                TimeSpan.FromMilliseconds(300.0),
                []TimedOffset{TimedOffset(0.0, 0.0), TimedOffset(0.5, 0.18), TimedOffset(1.0, 0.0),},
                Easing.EaseInOut
            )
        )
        pingPong = Playback.PingPong(1, Cubic.Tween(TimeSpan.FromMilliseconds(250.0)))
    }

    private func repeatBadge() {
        repeatPulse.To(0.0, repeat)
    }

    private func pingPongBadge() {
        let target = if pingPongOffset.Target <= 0.0 {
            24.0
        } else {
            0.0
        }
        pingPongOffset.To(target, pingPong)
    }

    protected override func Build() Blob -> Column{
        Gap: 12,
        AlignItems: AlignItems.Center,
        Row{
            Gap: 16,
            AlignItems: AlignItems.Center,
            Badge{
                Content: "Repeat",
                Tone: Tone.Warning,
                Style: Style{Transform: Transform{Scale: 1.0 + repeatPulse.Value}},
            },
            Badge{
                Content: "PingPong",
                Tone: Tone.Success,
                Style: Style{Transform: Transform{TranslateX: pingPongOffset.Value}},
            },
        },
        Row{
            Gap: 12,
            ActionButton{Content: "Repeat pulse", OnClick: () -> repeatBadge()},
            ActionButton{Content: "PingPong move", OnClick: () -> pingPongBadge()},
        },
    }
}
