import './SquatAnimation.css';

export default function SquatAnimation() {
  return (
    <div className="squat-stage">
      <div className="squat-figure">
        <svg
          viewBox="0 0 300 280"
          role="img"
          aria-label="Side view squat demonstration - correct form"
        >
          {/* Floor */}
          <path d="M20 240 H280" className="squat-floor" />

          <g className="squat-person">
            {/* Head */}
            <circle cx="160" cy="55" r="16" className="squat-head">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="55; 55; 90; 55; 55"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="160; 160; 152; 160; 160"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Neck */}
            <path d="M160 71 L160 85" className="squat-limb">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M160 71 L160 85;
                  M160 71 L160 85;
                  M152 106 L152 120;
                  M160 71 L160 85;
                  M160 71 L160 85
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Torso/Back */}
            <path d="M160 85 L155 145" className="squat-limb squat-torso">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M160 85 L155 145;
                  M160 85 L155 145;
                  M152 120 L145 170;
                  M160 85 L155 145;
                  M160 85 L155 145
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Hip joint */}
            <circle cx="155" cy="145" r="5" className="squat-joint">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="145; 145; 170; 145; 145"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="155; 155; 145; 155; 155"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Thigh (upper leg) */}
            <path d="M155 145 L162 190" className="squat-limb squat-thigh">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M155 145 L162 190;
                  M155 145 L162 190;
                  M145 170 L160 195;
                  M155 145 L162 190;
                  M155 145 L162 190
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Shin (lower leg) */}
            <path d="M162 190 L165 240" className="squat-limb squat-shin">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M162 190 L165 240;
                  M162 190 L165 240;
                  M160 195 L168 240;
                  M162 190 L165 240;
                  M162 190 L165 240
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Foot */}
            <path d="M165 240 L185 240" className="squat-foot">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M165 240 L185 240;
                  M165 240 L185 240;
                  M168 240 L188 240;
                  M165 240 L185 240;
                  M165 240 L185 240
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Arm (for balance) */}
            <path d="M160 90 L175 120 L178 145" className="squat-limb squat-arm">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M160 90 L175 120 L178 145;
                  M160 90 L175 120 L178 145;
                  M152 125 L170 150 L175 170;
                  M160 90 L175 120 L178 145;
                  M160 90 L175 120 L178 145
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>
          </g>

          {/* Depth indicator line */}
          <line 
            x1="20" 
            y1="170" 
            x2="280" 
            y2="170" 
            className="squat-depth-line"
            strokeDasharray="5,5"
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

      <div className="squat-instructions">
        <div className="instruction-phase standing">EM PÉ</div>
        <div className="instruction-phase descending">DESCENDO</div>
        <div className="instruction-phase bottom">AGACHADO</div>
        <div className="instruction-phase ascending">SUBINDO</div>
      </div>

      <div className="squat-caption">
        AGACHAMENTO CORRETO · VISTA LATERAL
      </div>
    </div>
  );
}
