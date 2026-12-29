import { useEffect, useState } from 'react';
import './SquatAnimation.css';

type P = [number, number];
type Pose = { near: P[][]; far?: P[][]; head: P };

// Knee or elbow position, keeping both segments the same length
function joint(a: P, b: P, side: number, len = 45): P {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const d = Math.hypot(dx, dy) || 1;
  const h = Math.sqrt(Math.max(0, len * len - (d / 2) ** 2));
  return [a[0] + dx / 2 - (side * h * dy) / d, a[1] + dy / 2 + (side * h * dx) / d];
}

const polar = (from: P, length: number, deg: number): P => [
  from[0] + length * Math.sin((deg * Math.PI) / 180),
  from[1] + length * Math.cos((deg * Math.PI) / 180),
];

const between = (a: P, b: P, k: number): P => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const smooth = (t: number) => (1 - Math.cos(2 * Math.PI * t)) / 2;

function jumpingJacks(t: number): Pose {
  const s = smooth(t);
  const feet = 200 - 10 * Math.sin(Math.PI * s);
  const hipY = feet - Math.sqrt(8100 - (40 * s) ** 2);
  const sh: P = [150, hipY - 58];
  const side = (k: number): P[][] => [
    [[150, hipY], [150 + k * (8 + 40 * s), feet]],
    [sh, polar(sh, 60, k * (15 + 150 * s))],
  ];
  return { near: [[[150, hipY], sh], ...side(1), ...side(-1)], head: [150, sh[1] - 20] };
}

function plank(t: number): Pose {
  const ankle: P = [58, 188];
  const sh: P = [205, 168 + 1.5 * smooth(t)];
  return {
    near: [
      [[62, 198], ankle, between(ankle, sh, 0.3), between(ankle, sh, 0.61), sh],
      [sh, [205, 198], [235, 198]],
    ],
    head: between(ankle, sh, 1.14),
  };
}

function lunges(t: number): Pose {
  const hip: P = [148, 116 + 36 * smooth(t)];
  const sh: P = [150, hip[1] - 58];
  const front: P = [178, 200];
  const back: P = [118, 190];
  return {
    far: [[hip, joint(hip, back, -1), back, [105, 200]]],
    near: [
      [hip, joint(hip, front, -1), front, [198, 200]],
      [hip, sh],
      [sh, [sh[0] - 6, sh[1] + 30], [hip[0] + 4, hip[1] - 4]],
    ],
    head: [152, sh[1] - 20],
  };
}

function mountainClimbers(t: number): Pose {
  const hip: P = [160, 160];
  const sh: P = [215, 140];
  const wave = Math.sin(2 * Math.PI * t);
  const leg = (a: number): P[] => {
    const ankle = between([76, 192], [150, 188], a);
    return [hip, joint(hip, ankle, -1), ankle, [ankle[0] + 4, ankle[1] + 8]];
  };
  return {
    far: [leg(Math.max(0, -wave))],
    near: [leg(Math.max(0, wave)), [hip, sh], [sh, [215, 170], [215, 200]]],
    head: [237, 134],
  };
}

function gluteBridge(t: number): Pose {
  const y = 192 - 36 * smooth(t);
  const sh: P = [90, 192];
  const hip: P = [90 + Math.sqrt(58 ** 2 - (192 - y) ** 2), y];
  const ankle: P = [195, 198];
  return {
    near: [[sh, hip, joint(hip, ankle, -1), ankle, [213, 200]], [sh, [148, 199]]],
    head: [70, 188],
  };
}

function highKnees(t: number): Pose {
  const hip: P = [150, 112];
  const sh: P = [153, 55];
  const wave = Math.sin(2 * Math.PI * t);
  const a = Math.max(0, wave);
  const b = Math.max(0, -wave);
  const leg = (k: number): P[] => {
    const ankle: P = [150 + 38 * k, 200 - 45 * k];
    return [hip, joint(hip, ankle, -1), ankle, [ankle[0] + 18, ankle[1]]];
  };
  const arm = (k: number): P[] => {
    const elbow = polar(sh, 30, -35 + 80 * k);
    return [sh, elbow, polar(elbow, 28, 55 + 80 * k)];
  };
  return { far: [leg(b), arm(a)], near: [leg(a), [hip, sh], arm(b)], head: [155, 34] };
}

const exercises = [
  { name: 'Jumping Jacks', text: 'Jump your feet apart as you raise your arms, then return.', pose: jumpingJacks, speed: 1400, view: 'FRONT', sets: '3 × 20', time: '40 sec', rest: '30 sec' },
  { name: 'Plank', text: 'Rest on your forearms and keep your body straight.', pose: plank, speed: 3000, view: 'SIDE', sets: '3 holds', time: '30 sec', rest: '30 sec' },
  { name: 'Lunges', text: 'Lower your back knee towards the floor. Switch legs.', pose: lunges, speed: 3200, view: 'SIDE', sets: '3 × 10 each', time: '60 sec', rest: '45 sec' },
  { name: 'Mountain Climbers', text: 'From a high plank, drive one knee forward at a time.', pose: mountainClimbers, speed: 1400, view: 'SIDE', sets: '3 × 20', time: '30 sec', rest: '45 sec' },
  { name: 'Glute Bridge', text: 'Push through your heels and lift your hips.', pose: gluteBridge, speed: 3000, view: 'SIDE', sets: '3 × 12', time: '45 sec', rest: '30 sec' },
  { name: 'High Knees', text: 'Run on the spot, lifting your knees to hip height.', pose: highKnees, speed: 1000, view: 'SIDE', sets: '3 rounds', time: '30 sec', rest: '30 sec' },
];

const d = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');

export default function MoreExercises({ only }: { only?: string }) {
  const [now, setNow] = useState(0);

  useEffect(() => {
    let id = 0;
    const tick = (n: number) => {
      setNow(n);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      {exercises.filter((ex) => !only || ex.name === only).map((ex) => {
        const { near, far = [], head } = ex.pose((now % ex.speed) / ex.speed);
        return (
          <div key={ex.name} style={{ marginTop: '40px', maxWidth: '500px' }}>
            <h2>{ex.name}</h2>
            <p>{ex.text}</p>
            <div className="squat-stage">
              <div className="squat-figure">
                <svg viewBox="0 -10 300 220" role="img" aria-label={`${ex.name} demonstration`}>
                  <path d="M20 204 H280" className="squat-floor" />
                  <g opacity="0.45">
                    {far.map((l, i) => <path key={i} d={d(l)} className="squat-limb" />)}
                  </g>
                  {near.map((l, i) => <path key={i} d={d(l)} className="squat-limb" />)}
                  {near.flatMap((l) => l.slice(1, -1)).map((p, i) => (
                    <circle key={i} cx={p[0]} cy={p[1]} r="5" className="squat-joint" />
                  ))}
                  <circle cx={head[0]} cy={head[1]} r="13" className="squat-head" />
                </svg>
              </div>
              <div className="squat-caption">{ex.name} · {ex.view} VIEW</div>
            </div>
            <div className="stats-grid" style={{ marginTop: '16px' }}>
              <div className="stat-card"><span className="stat-label">Sets × Reps</span><strong>{ex.sets}</strong></div>
              <div className="stat-card"><span className="stat-label">Time per set</span><strong>{ex.time}</strong></div>
              <div className="stat-card"><span className="stat-label">Rest</span><strong>{ex.rest}</strong></div>
            </div>
          </div>
        );
      })}
    </>
  );
}
