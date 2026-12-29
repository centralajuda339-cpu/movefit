import './SquatAnimation.css';

export default function SquatAnimation() {
  return (
    <div className="squat-stage">
      <div className="squat-figure">
        <svg
          viewBox="0 0 300 280"
          role="img"
          aria-label="Side view squat demonstration - correct form with knee articulation"
        >
          {/* Floor */}
          <path d="M20 240 H280" className="squat-floor" />

          <g className="squat-person">
            {/* Head */}
            <circle cx="155" cy="50" r="15" className="squat-head">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="50; 50; 95; 50; 50"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="155; 155; 148; 155; 155"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Neck */}
            <path d="M155 65 L155 78" className="squat-limb">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M155 65 L155 78;
                  M155 65 L155 78;
                  M148 110 L148 123;
                  M155 65 L155 78;
                  M155 65 L155 78
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Torso/Back */}
            <path d="M155 78 L150 140" className="squat-limb squat-torso">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M155 78 L150 140;
                  M155 78 L150 140;
                  M148 123 L140 168;
                  M155 78 L150 140;
                  M155 78 L150 140
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Hip joint */}
            <circle cx="150" cy="140" r="6" className="squat-joint">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="140; 140; 168; 140; 140"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="150; 150; 140; 150; 150"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Thigh (upper leg) - from hip to knee */}
            <path d="M150 140 L158 185" className="squat-limb squat-thigh">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M150 140 L158 185;
                  M150 140 L158 185;
                  M140 168 L162 192;
                  M150 140 L158 185;
                  M150 140 L158 185
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Knee joint */}
            <circle cx="158" cy="185" r="5" className="squat-joint squat-knee">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="185; 185; 192; 185; 185"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="158; 158; 162; 158; 158"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Shin (lower leg) - from knee to ankle */}
            <path d="M158 185 L162 240" className="squat-limb squat-shin">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M158 185 L162 240;
                  M158 185 L162 240;
                  M162 192 L170 240;
                  M158 185 L162 240;
                  M158 185 L162 240
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Ankle joint */}
            <circle cx="162" cy="240" r="4" className="squat-joint squat-ankle">
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="162; 162; 170; 162; 162"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Foot */}
            <path d="M162 240 L182 240" className="squat-foot">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M162 240 L182 240;
                  M162 240 L182 240;
                  M170 240 L190 240;
                  M162 240 L182 240;
                  M162 240 L182 240
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Shoulder */}
            <circle cx="155" cy="82" r="5" className="squat-joint squat-shoulder">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="82; 82; 127; 82; 82"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="155; 155; 148; 155; 155"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>

            {/* Arm - STRETCHED FORWARD for balance */}
            <path d="M155 82 L185 95 L200 100" className="squat-limb squat-arm">
              <animate
                attributeName="d"
                dur="3s"
                repeatCount="indefinite"
                values="
                  M155 82 L185 95 L200 100;
                  M155 82 L185 95 L200 100;
                  M148 127 L178 135 L195 138;
                  M155 82 L185 95 L200 100;
                  M155 82 L185 95 L200 100
                "
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </path>

            {/* Hand */}
            <circle cx="200" cy="100" r="4" className="squat-hand">
              <animate
                attributeName="cy"
                dur="3s"
                repeatCount="indefinite"
                values="100; 100; 138; 100; 100"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
              <animate
                attributeName="cx"
                dur="3s"
                repeatCount="indefinite"
                values="200; 200; 195; 200; 200"
                keyTimes="0; 0.15; 0.5; 0.85; 1"
              />
            </circle>
          </g>

          {/* Depth indicator line - parallel position */}
          <line 
            x1="20" 
            y1="168" 
            x2="280" 
            y2="168" 
            className="squat-depth-line"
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

          {/* Angle indicator at knee */}
          <path 
            d="M158 185 L158 175 A10 10 0 0 1 168 185" 
            className="squat-angle-indicator"
            fill="none"
          >
            <animate
              attributeName="opacity"
              dur="3s"
              repeatCount="indefinite"
              values="0; 0; 0.7; 0; 0"
              keyTimes="0; 0.15; 0.5; 0.85; 1"
            />
          </path>
        </svg>
      </div>

            <div className="squat-instructions">
        <div className="instruction-phase standing">STANDING</div>
        <div className="instruction-phase descending">DESCENDING</div>
        <div className="instruction-phase bottom">BOTTOM POSITION</div>
        <div className="instruction-phase ascending">ASCENDING</div>
      </div>

      <div className="squat-caption">
        CORRECT SQUAT · SIDE VIEW
      </div>
    </div>
  );
}
