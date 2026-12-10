package Goo.Animations

/// Describes an additive `Offset` at a normalized `Time` from zero through one.
public data struct TimedOffset {
    private var time float64
    private var offset float64

    /// Creates a timed additive offset.
    /// @param time normalized time from zero through one
    /// @param offset additive offset applied at this time
    public init(time float64, offset float64) {
        this.time = time
        this.offset = offset
    }

    /// Gets or initializes the normalized time from zero through one.
    public prop Time float64 {
        get -> time;
        init -> time = value
    }

    /// Gets or initializes the additive offset applied at this time.
    public prop Offset float64 {
        get -> offset;
        init -> offset = value
    }
}
