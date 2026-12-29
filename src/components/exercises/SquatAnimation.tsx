import { useEffect, useState } from 'react';
import './SquatAnimation.css';

type Point = { x: number; y: number };

const ANKLE: Point = { x: 150, y: 240 };
const SHIN = 52;
const THIGH = 52;
const TORSO = 65;
const ARM = 55;
const DURATION = 3200;
const PHASES = ['STANDING', 'DESCENDING', 'BOTTOM POSITION', 'ASCENDING'];

const ease = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

function getFrame(t: number) {
  if (t < 0.15) return { depth: 0, phase: 0 };
  if (t < 0.45) return { depth: ease((t - 0.15) / 0.3), phase: 1 };
  if (t < 0.55) return { depth: 1, phase: 2 };
  if (t < 0.85) return { depth: 1 - ease((t - 0.55) / 0.3), phase: 3 };
  return { depth: 0, phase: 0 };
}

// New point from a start point, a length and an angle (0 = straight up)
const move = (from: Point, length: number, degrees: number): Point => {
  const r = (degrees * Math.PI) / 180;
  return { x: from.x + Math.sin(r) * length, y: from.y - Math.cos(r) * length };
};

const line = (...points: Point[]) =>
  points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ');

export default function SquatAnimation() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    let id = 0;
    const tick = (now: number) => {
      setTime((now % DURATION) / DURATION);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  const { depth, phase } = getFrame(time);

  const knee = move(ANKLE, SHIN, 30 * depth);        // knee goes forward
  const hip = move(knee, THIGH, -85 * depth);        // hips go back and down
  const shoulder = move(hip, TORSO, 40 * depth);     // torso leans forward
  const head = move(shoulder, 25, 40 * depth);
  const hand = move(shoulder, ARM, 165 - 75 * depth); // arms rise forward

  return (
    <div className="squat-stage">
      <div className="squat-figure">
        <svg viewBox="0 0 300 280" role="img" aria-label="Side view squat demonstration">
          <path d="M20 244 H280" className="squat-floor" />
          <path d="M20 193 H280" className="squat-depth-line" strokeDasharray="6,4"
            style={{ opacity: depth * 0.8 }} />

          <path d={line(ANKLE, { x: 175, y: 240 })} className="squat-foot" />
          <path d={line(ANKLE, knee)} className="squat-limb squat-shin" />
          <path d={line(knee, hip)} className="squat-limb squat-thigh" />
          <path d={line(hip, shoulder)} className="squat-limb squat-torso" />
          <path d={line(shoulder, head)} className="squat-limb" />
          <circle cx={head.x} cy={head.y} r="14" className="squat-head" />
          <path d={line(shoulder, hand)} className="squat-limb squat-arm" />
          <circle cx={hand.x} cy={hand.y} r="4" className="squat-hand" />

          {[ANKLE, knee, hip, shoulder].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="5" className="squat-joint" />
          ))}
        </svg>
      </div>

      <div className="squat-instructions">
        {PHASES.map((label, i) => (
          <div
            key={label}
            className="instruction-phase"
            style={{
              animation: 'none',
              ...(i === phase && { background: 'rgba(74,222,128,0.3)', color: '#4ade80' }),
            }}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="squat-caption">CORRECT SQUAT · SIDE VIEW</div>
    </div>
  );
}
