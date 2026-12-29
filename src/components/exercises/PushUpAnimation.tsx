import './PushUpAnimation.css';

export default function PushUpAnimation() {
  return (
    <div className="pushup-stage">
      <div className="pushup-figure">
        <svg
          viewBox="0 0 300 280"
          role="img"
          aria-label="Side view push-up demonstration - correct form"
        >
          {/* Floor */}
          <path d="M20 240 H280" className="pushup-floor" />

          <g className="pushup-person">
            {/* Head */}
            <circle cx="165" cy="135" r="15" className="pushup-head">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="135; 135; 175; 135; 135"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="165; 165; 165; 165; 165"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Neck */}
            <path d="M165 150 L165 160" className="pushup-limb">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M165 150 L165 160;
                  M165 150 L165 160;
                  M165 190 L165 200;
                  M165 150 L165 160;
                  M165 150 L165 160
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Torso (Rigid Body) */}
            <path d="M165 160 L195 185" className="pushup-limb pushup-torso">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M165 160 L195 185;
                  M165 160 L195 185;
                  M165 200 L195 225;
                  M165 160 L195 185;
                  M165 160 L195 185
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Hip Joint */}
            <circle cx="195" cy="185" r="5" className="pushup-joint pushup-hip">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="185; 185; 225; 185; 185"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="195; 195; 195; 195; 195"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Legs (Rigid extension from hip) */}
            <path d="M195 185 L245 205" className="pushup-limb pushup-legs">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M195 185 L245 205;
                  M195 185 L245 205;
                  M195 225 L245 245;
                  M195 185 L245 205;
                  M195 185 L245 205
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Ankle Joint (Pivot point on toes) */}
            <circle cx="245" cy="205" r="4" className="pushup-joint pushup-ankle">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="205; 205; 245; 205; 205"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="245; 245; 245; 245; 245"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Feet (Toes on floor) */}
            <path d="M245 205 L260 205" className="pushup-foot">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M245 205 L260 205;
                  M245 205 L260 205;
                  M245 245 L260 245;
                  M245 205 L260 205;
                  M245 205 L260 205
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Shoulder Joint */}
            <circle cx="165" cy="160" r="5" className="pushup-joint pushup-shoulder">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="160; 160; 200; 160; 160"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="165; 165; 165; 165; 165"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Upper Arm (Shoulder to Elbow) - 45 degree angle */}
            <path d="M165 160 L145 195" className="pushup-limb pushup-upper-arm">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M165 160 L145 195;
                  M165 160 L145 195;
                  M165 200 L145 235;
                  M165 160 L145 195;
                  M165 160 L145 195
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Elbow Joint */}
            <circle cx="145" cy="195" r="5" className="pushup-joint pushup-elbow">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="195; 195; 235; 195; 195"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="145; 145; 145; 145; 145"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Forearm (Elbow to Hand) - Fixed hand position */}
            <path d="M145 195 L130 240" className="pushup-limb pushup-forearm">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M145 195 L130 240;
                  M145 195 L130 240;
                  M145 235 L130 240;
                  M145 195 L130 240;
                  M145 195 L130 240
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Hand (Fixed on floor) */}
            <circle cx="130" cy="240" r="4" className="pushup-hand" />
          </g>

          {/* Depth indicator line (chest height at bottom) */}
          <line 
            x1="20" 
            y1="235" 
            x2="280" 
            y2="235" 
            className="pushup-depth-line"
            strokeDasharray="6,4"
          >
            <animate
              attributeName="opacity"
              dur="3s"
              repeatCount="indefinite"
              values="0; 0; 1; 0; 0"
              keyTimes="0; 0.15; 0.5; 0.85; 1"
            />
          </line>
        </svg>
      </div>

      <div className="pushup-instructions">
        <div className="instruction-phase top">TOP POSITION</div>
        <div className="instruction-phase lowering">LOWERING</div>
        <div className="instruction-phase bottom">BOTTOM</div>
        <div className="instruction-phase pushing">PUSHING UP</div>
      </div>

      <div className="pushup-caption">
        PUSH-UP DEMONSTRATION · SIDE VIEW
      </div>
    </div>
  );
}
