package Goo.Animations.Widgets

import Goo

class AnimationGallery : Cell {
    protected override func Build() Blob -> Column{
        Width: Length.Percent(100),
        Height: Length.Percent(100),
        Padding: 32,
        Gap: 24,
        AlignItems: AlignItems.Center,
        JustifyContent: JustifyContent.Center,
        BackgroundColor: Color.Rgb(17, 21, 28),
        Text{Content: "Motion Primitives", FontSize: 24, Color: Color.White},
        Cell.Mount[TweenDemo](),
        Cell.Mount[StaggerDemo](),
        Cell.Mount[KeyframeDemo](),
        Cell.Mount[PlaybackDemo](),
    }
}

func Main() {
    Application.Configure("Goo Animation Widgets", "0.5.0", "dev.obselate.gooanimations.widgets")
    Application.Run(Window{Title: "Goo Animations Widgets", Size: LayoutSize(460, 680), Root: AnimationGallery{}})
}
