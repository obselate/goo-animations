package Goo.Animations

import Goo

/// Describes one point in an authored scalar animation.
/// `Time` and `Progress` are normalized from zero through one. `Offset` is added
/// to the interpolated value. `Easing` controls the segment from this frame to the next.
public data struct Keyframe {
    private var time float64
    private var progress float64
    private var offset float64
    private var easing Easing

    /// Creates a keyframe with normalized time, progress, optional additive offset, and segment easing.
    /// @param time normalized time from zero through one
    /// @param progress normalized interpolation progress
    /// @param offset additive offset applied at this keyframe
    /// @param easing easing used from this keyframe to the next
    public init(time float64, progress float64, offset float64 = 0.0, easing Easing = Easing.Linear) {
        this.time = time
        this.progress = progress
        this.offset = offset
        this.easing = easing
    }

    /// Gets or initializes the normalized keyframe time from zero through one.
    public prop Time float64 {
        get -> time;
        init -> time = value
    }

    /// Gets or initializes the normalized interpolation progress from start to target.
    public prop Progress float64 {
        get -> progress;
        init -> progress = value
    }

    /// Gets or initializes the additive offset applied at this keyframe.
    public prop Offset float64 {
        get -> offset;
        init -> offset = value
    }

    /// Gets or initializes the easing controlling the segment from this keyframe to the next.
    public prop Easing Easing {
        get -> easing;
        init -> easing = value
    }
}
