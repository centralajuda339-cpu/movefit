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
          {/* Floor */}
          <path d="M35 238 H265" className="squat-floor" />

          <g className="squat-person">
            {/* Back leg - thigh and shin */}
            <path
              d="M145 145 L125 190 L118 230"
              className="squat-limb squat-leg-back"
            />
            {/* Back foot */}
            <path
              d="M118 230 L99 230"
              className="squat-foot"
            />

            {/* Front leg - thigh and shin */}
            <path
              d="M145 145 L165 190 L174 230"
              className="squat-limb squat-leg-front"
            />
            {/* Front foot */}
            <path
              d="M174 230 L194 230"
              className="squat-foot"
            />

            {/* Torso */}
            <path
              d="M145 145 L137 91"
              className="squat-limb squat-torso"
            />

            {/* Neck */}
            <path
              d="M137 91 L139 75"
              className="squat-limb squat-neck"
            />

            {/* Head */}
            <circle cx="139" cy="57" r="17" className="squat-head" />

            {/* Arms */}
            <path
              d="M139 91 L111 120 L105 143"
              className="squat-limb squat-arm-left"
            />
            <path
              d="M139 91 L165 119 L172 141"
              className="squat-limb squat-arm-right"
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
