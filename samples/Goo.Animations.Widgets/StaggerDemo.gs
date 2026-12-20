package Goo.Animations.Widgets

import Goo
import Goo.Animations
import Goo.Widgets
import System

class StaggerDemo : Cell {
    private let badgeProgress[]Anim[float64]

    init() {
        badgeProgress = []Anim[float64]{Animate(0.0), Animate(0.0), Animate(0.0), Animate(0.0), Animate(0.0)}
    }

    private func toggleBadges() {
        let target = if badgeProgress[0].Target == 0.0 {
            1.0
        } else {
            0.0
        }
        Stagger.To(badgeProgress, target, Spring.Critical(14.0), TimeSpan.FromMilliseconds(120.0))
    }

    protected override func Build() Blob {
        let badges = Row{Gap: 12, AlignItems: AlignItems.Center}
        for index in 0 ... badgeProgress.Length {
            let value = badgeProgress[index].Value
            badges.Add(
                Badge{
                    Content: (index + 1).ToString(),
                    Tone: Tone.Info,
                    Style: Style{Transform: Transform{Scale: 0.7 + value * 0.3}},
                }
            )
        }
        return Column{
            Gap: 12,
            AlignItems: AlignItems.Center,
            badges,
            ActionButton{Content: "Stagger badges", OnClick: () -> toggleBadges()},
        }
    }
}
