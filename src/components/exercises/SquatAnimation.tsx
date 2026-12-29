import './SquatAnimation.css';

export default function SquatAnimation() {
  return (
    <div className="squat-stage">
      <div className="squat-figure">
        <svg
          viewBox="0 0 300 280"
          role="img"
          aria-label="Side view squat demonstration"
        >
          <path d="M35 238 H265" className="squat-floor" />

          <g className="squat-person">
            {/* Back leg */}
            <path
              d="M145 145 L118 185 L118 230 L99 230"
              className="squat-limb"
            />

            {/* Front leg */}
            <path
              d="M145 145 L174 185 L174 230 L194 230"
              className="squat-limb"
            />

            {/* Connected torso and neck */}
            <path
              d="M145 145 L137 91 L139 75"
              className="squat-limb"
            />

            {/* Head */}
            <circle cx="139" cy="57" r="17" className="squat-head" />

            {/* Arms */}
            <path
              d="M139 91 L111 120 L105 143"
              className="squat-limb"
            />
            <path
              d="M139 91 L165 119 L172 141"
              className="squat-limb"
            />
          </g>
        </svg>
      </div>

      <div className="squat-caption">
        SQUAT DEMONSTRATION · SIDE VIEW
      </div>
    </div>
  );
}
