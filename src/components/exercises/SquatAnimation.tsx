import './SquatAnimation.css';

export default function SquatAnimation() {
  return (
    <div className="squat-stage">
      <div className="squat-figure">
        <svg
          viewBox="0 0 260 260"
          role="img"
          aria-label="Side view squat exercise demonstration"
        >
          {/* Ground */}
          <path d="M35 225 H225" className="squat-floor" />

          {/* Back leg */}
          <g className="squat-back-leg">
            <path d="M112 137 L105 183 L105 218 L87 218"
              className="squat-limb" />
          </g>

          {/* Front leg */}
          <g className="squat-front-leg">
            <path d="M112 137 L145 183 L145 218 L164 218"
              className="squat-limb" />
          </g>

          {/* Body */}
          <g className="squat-body">
            <path d="M112 137 L119 82"
              className="squat-limb" />
            <circle cx="124" cy="62" r="16" className="squat-head" />
            <path d="M119 91 L145 119 L151 135"
              className="squat-limb" />
            <path d="M119 91 L91 119 L88 135"
              className="squat-limb" />
          </g>
        </svg>
      </div>

      <div className="squat-caption">SQUAT DEMONSTRATION · SIDE VIEW</div>
    </div>
  );
}
