using Goo;
using Goo.Animations;
using Xunit;

namespace Goo.Animations.Interop.Tests;

public sealed class CSharpInteropTests
{
    private sealed class CSharpCell : Cell
    {
        public Anim<double> Value { get; }
        public Anim<double> Second { get; }
        public Timeline Sequence { get; }

        public CSharpCell()
        {
            Value = Animate(0.0);
            Second = Animate(0.0);
            Sequence = new Timeline(Animate(0.0));
        }

        protected override Blob Build() => new Container();
    }

    [Fact]
    public void MotionSpecWorksWithExtensionImplicitOperatorAndTimeSpan()
    {
        MotionSpec cubic = Cubic.Tween(TimeSpan.FromMilliseconds(250));
        Func<double, double, double, Simulation> factory = cubic;
        var sim = factory(0.0, 10.0, 0.0);
        Assert.True(sim.Done(TimeSpan.FromMilliseconds(250)));
        Assert.Equal(10.0, sim.Position(TimeSpan.FromMilliseconds(250)));

        var cell = new CSharpCell();
        cell.Value.To(1.0, cubic);
        Assert.Equal(1.0, cell.Value.Target);

        cubic.ApplyTo(cell.Second, 2.0);
        Assert.Equal(2.0, cell.Second.Target);

        Stagger.To([cell.Value, cell.Second], 5.0, Spring.Critical(), TimeSpan.FromMilliseconds(80));
        Assert.Equal(5.0, cell.Second.Target);

        var loop = Playback.LoopPingPong(Keyframes.Tween(TimeSpan.FromMilliseconds(200), [new Keyframe(0.0, 0.0), new Keyframe(1.0, 1.0)]));
        Assert.True(loop(0.0, 1.0, 0.0).IsInfinite);

        cell.Sequence.Run(TimeSpan.FromMilliseconds(100), () => { }).Hold(TimeSpan.FromMilliseconds(50));
        Assert.False(cell.Sequence.IsRunning);
    }
}
