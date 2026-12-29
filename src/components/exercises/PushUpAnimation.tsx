import { useEffect, useState } from 'react';
import './SquatAnimation.css';

type Point = { x: number; y: number };

const ANKLE: Point = { x: 55, y: 158 };
const HAND: Point = { x: 215, y: 167 };
const BODY = 165;
const ARM = 34;
const DURATION = 3200;
const PHASES = ['TOP POSITION', 'LOWERING', 'BOTTOM', 'PUSHING UP'];

const ease = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;

function getFrame(t: number) {
  if (t < 0.15) return { depth: 0, phase: 0 };
  if (t < 0.45) return { depth: ease((t - 0.15) / 0.3), phase: 1 };
  if (t < 0.55) return { depth: 1, phase: 2 };
  if (t < 0.85) return { depth: 1 - ease((t - 0.55) / 0.3), phase: 3 };
  return { depth: 0, phase: 0 };
}

const line = (...points: Point[]) =>
  points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ');

export default function PushUpAnimation() {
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

  // Shoulder moves down, body stays straight
  const shoulderY = 101 + 44 * depth;
  const dy = shoulderY - ANKLE.y;
  const shoulder = { x: ANKLE.x + Math.sqrt(BODY * BODY - dy * dy), y: shoulderY };
  const along = (distance: number): Point => ({
    x: ANKLE.x + ((shoulder.x - ANKLE.x) * distance) / BODY,
    y: ANKLE.y + ((shoulder.y - ANKLE.y) * distance) / BODY,
  });
  const knee = along(45);
  const hip = along(92);
  const neck = along(BODY + 10);
  const head = along(BODY + 23);

  // Elbow: both arm segments keep the same length
  const ax = HAND.x - shoulder.x;
  const ay = HAND.y - shoulder.y;
  const d = Math.hypot(ax, ay);
  const h = Math.sqrt(Math.max(0, ARM * ARM - (d / 2) ** 2));
  const elbow = {
    x: shoulder.x + ax / 2 - (ay / d) * h,
    y: shoulder.y + ay / 2 + (ax / d) * h,
  };

  return (
    <div className="squat-stage">
      <div className="squat-figure">
        <svg viewBox="0 0 300 200" role="img" aria-label="Side view push-up demonstration">
          <path d="M20 171 H280" className="squat-floor" />

          <path d={line(ANKLE, { x: 60, y: 167 })} className="squat-foot" />
          <path d={line(ANKLE, knee)} className="squat-limb squat-shin" />
          <path d={line(knee, hip)} className="squat-limb squat-thigh" />
          <path d={line(hip, shoulder)} className="squat-limb squat-torso" />
          <path d={line(shoulder, neck)} className="squat-limb" />
          <circle cx={head.x} cy={head.y} r="12" className="squat-head" />

          <path d={line(shoulder, elbow, HAND)} className="squat-limb squat-arm" />
          <path d={line(HAND, { x: 227, y: 167 })} className="squat-foot" />

          {[knee, hip, shoulder, elbow].map((p, i) => (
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

      <div className="squat-caption">PUSH-UP · SIDE VIEW</div>
    </div>
  );
}
