
import './SquatAnimation.css';

export default function SquatAnimation() {
  return (
    <div className="squat-stage">
      <div className="squat-figure">
        <svg
          viewBox="0 0 240 260"
          role="img"
          aria-label="Animated demonstration of a squat exercise"
        >
          <circle cx="120" cy="38" r="17" className="squat-head" />

          <g className="squat-body">
            <path d="M120 59 L120 124" className="squat-limb" />
            <path d="M120 75 L91 111 L82 132" className="squat-limb" />
            <path d="M120 75 L149 111 L158 132" className="squat-limb" />
          </g>

          <g className="squat-left-leg">
            <path d="M120 124 L91 166 L91 207" className="squat-limb" />
          </g>

          <g className="squat-right-leg">
            <path d="M120 124 L149 166 L149 207" className="squat-limb" />
          </g>

          <path d="M65 210 H175" className="squat-floor" />
        </svg>
      </div>
      <div className="squat-caption">SQUAT DEMONSTRATION</div>
    </div>
  );
}
