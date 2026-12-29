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
          {/* Head, torso and arms */}
          <g className="squat-upper-body">
            <circle cx="120" cy="38" r="16" className="squat-head" />
            <path d="M120 58 L120 130" className="squat-limb" />
            <path d="M120 76 L92 110 L82 132" className="squat-limb" />
            <path d="M120 76 L148 110 L158 132" className="squat-limb" />
          </g>

          {/* Left leg */}
          <g className="squat-left-leg">
            <path d="M120 130 L92 174" className="squat-limb" />
            <g className="squat-left-calf">
              <path d="M92 174 L92 215 L76 215" className="squat-limb" />
            </g>
          </g>

          {/* Right leg */}
          <g className="squat-right-leg">
            <path d="M120 130 L148 174" className="squat-limb" />
            <g className="squat-right-calf">
              <path d="M148 174 L148 215 L164 215" className="squat-limb" />
            </g>
          </g>

          <path d="M65 220 H175" className="squat-floor" />
        </svg>
      </div>

      <div className="squat-caption">SQUAT DEMONSTRATION</div>
    </div>
  );
}
