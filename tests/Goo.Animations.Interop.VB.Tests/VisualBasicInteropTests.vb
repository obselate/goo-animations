Imports Goo
Imports Goo.Animations
Imports System
Imports System.Collections.Generic
Imports Xunit

Public NotInheritable Class VisualBasicInteropTests
    Private NotInheritable Class VbCell
        Inherits Cell

        Public ReadOnly Property Value As Anim(Of Double)
        Public ReadOnly Property Sequence As Timeline

        Public Sub New()
            Value = Animate(0.0)
            Sequence = New Timeline(Animate(0.0))
        End Sub

        Protected Overrides Function Build() As Blob
            Return New Container()
        End Function
    End Class

    <Fact>
    Public Sub VisualBasicConsumesMotionSpecPlaybackStaggerAndTimeline()
        Dim spec As MotionSpec = Cubic.Tween(TimeSpan.FromMilliseconds(200))
        Dim cell As New VbCell()
        spec.ApplyTo(cell.Value, 3.0)
        Assert.Equal(3.0, cell.Value.Target)

        Dim list As New List(Of Anim(Of Double)) From {cell.Value}
        Stagger.To(list, 6.0, Spring.Damped(12.0), TimeSpan.FromMilliseconds(40.0))
        Assert.Equal(6.0, cell.Value.Target)

        Dim loopFactory = Playback.Loop(spec)
        Assert.True(loopFactory(0.0, 1.0, 0.0).IsInfinite)
        Assert.False(cell.Sequence.IsRunning)
    End Sub
End Class
