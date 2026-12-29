```tsx
import './SquatAnimation.css';

export default function SquatAnimation() {
  return (
    <div className="squat-stage">
      <div className="squat-figure">
        <svg
          viewBox="0 0 240 260"
          role="img"
          aria-label="Animated squat exercise demonstration"
        >
          {/* Upper body and head */}
          <g className="squat-upper-body">
            <circle cx="120" cy="38" r="16" className="squat-head" />

            <path
              d="M120 58 L120 125"
              className="squat-limb"
            />

            {/* Arms */}
            <path
              d="M120 76 L91 111 L82 132"
              className="squat-limb"
            />

            <path
              d="M120 76 L149 111 L158 132"
              className="squat-limb"
            />
          </g>

          {/* Left leg */}
          <g className="squat-left-thigh">
            <path
              d="M120 125 L92 166"
              className="squat-limb"
            />

            <g className="squat-left-calf">
              <path
                d="M92 166 L92 207 L77 207"
                className="squat-limb"
              />
            </g>
          </g>

          {/* Right leg */}
          <g className="squat-right-thigh">
            <path
              d="M120 125 L148 166"
              className="squat-limb"
            />

            <g className="squat-right-calf">
              <path
                d="M148 166 L148 207 L163 207"
                className="squat-limb"
              />
            </g>
          </g>

          <path
            d="M65 211 H175"
            className="squat-floor"
          />
        </svg>
      </div>

      <div className="squat-caption">
        SQUAT DEMONSTRATION
      </div>
    </div>
  );
}
```
