import { useEffect, useState } from 'react';
import { exercises, Exercise } from '../data/exercises';
import SquatAnimation from './exercises/SquatAnimation';
import PushUpAnimation from './exercises/PushUpAnimation';
import MoreExercises from './exercises/MoreExercises';

const styles = `
.tp { margin-top: 24px; width: 100%; max-width: 500px; }
.tp-list { display: flex; flex-direction: column; gap: 12px; }
.tp-card { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; width: 100%;
  box-sizing: border-box; padding: 16px; border-radius: 16px; background: #102B43;
  border: 1px solid rgba(255,255,255,0.08); color: #F4F7FB; text-align: left; font: inherit; }
.tp-card small { color: #9aabbd; }
.tp-player { align-items: center; text-align: center; margin-top: 16px; }
.tp-time { font-size: 56px; line-height: 1.1; }
.tp-row { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.tp-btn { padding: 12px 24px; border: 0; border-radius: 12px; background: #A3F36B;
  color: #071426; font: inherit; font-weight: 700; white-space: nowrap; cursor: pointer; }
.tp .stats-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.tp .stat-card { display: flex; flex-direction: column; align-items: center; text-align: center;
  gap: 4px; min-width: 0; padding: 12px 6px; }
`;

// [sets, seconds of work, seconds of rest]
const plan: Record<string, [number, number, number]> = {
  'squats': [3, 40, 45],
  'push-ups': [3, 35, 60],
  'jumping-jacks': [3, 40, 30],
  'plank': [3, 30, 30],
  'lunges': [3, 60, 45],
  'mountain-climbers': [3, 30, 45],
  'glute-bridge': [3, 45, 30],
  'high-knees': [3, 30, 30],
};

type Stage = 'idle' | 'ready' | 'work' | 'rest' | 'done';

function logWorkout(name: string, seconds: number) {
  try {
    const list = JSON.parse(localStorage.getItem('movefit-workouts') || '[]');
    list.unshift({ date: new Date().toLocaleDateString('en-CA'), name, seconds });
    localStorage.setItem('movefit-workouts', JSON.stringify(list));
  } catch {
    // storage not available
  }
}
function Player({ exercise }: { exercise: Exercise }) {
  const [sets, work, rest] = plan[exercise.id];
  const [stage, setStage] = useState<Stage>('idle');
  const [set, setSet] = useState(1);
  const [left, setLeft] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = stage === 'ready' || stage === 'work' || stage === 'rest';
  // Keep the screen on while the timer is running
useEffect(() => {
  if (!running || paused) return;
  let lock: any = null;
  let cancelled = false;

  const request = async () => {
    try {
      const result = await (navigator as any).wakeLock?.request('screen');
      if (cancelled) result?.release();
      else lock = result;
    } catch {
      // not supported or blocked (for example, battery saver)
    }
  };

  const onVisible = () => {
    if (document.visibilityState === 'visible') request();
  };

  request();
  document.addEventListener('visibilitychange', onVisible);

  return () => {
    cancelled = true;
    document.removeEventListener('visibilitychange', onVisible);
    lock?.release();
  };
}, [running, paused]);

  const go = (next: Stage, seconds: number) => {
    setStage(next);
    setLeft(seconds);
  };

  useEffect(() => {
    if (!running || paused) return;
    const id = window.setTimeout(() => {
      if (left > 1) setLeft(left - 1);
      else if (stage === 'ready') go('work', work);
      else if (stage === 'work') {
        if (set < sets) go('rest', rest);
        else { logWorkout(exercise.name, sets * work); setStage('done'); }
      } else {
        setSet(set + 1);
        go('ready', 3);
      }
    }, 1000);
    return () => window.clearTimeout(id);
  }, [running, paused, left, stage, set, sets, work, rest]);

  const start = () => {
    setSet(1);
    setPaused(false);
    go('ready', 3);
  };

  const labels = { ready: 'Get ready', work: 'Go!', rest: 'Rest' };

  return (
    <div className="tp-card tp-player">
      {stage === 'idle' && <button className="tp-btn" onClick={start}>Start</button>}

      {running && (
        <>
          <small>{paused ? 'Paused' : labels[stage as keyof typeof labels]} · Set {set} of {sets}</small>
          <strong className="tp-time">{left}</strong>
          <div className="tp-row">
            <button className="tp-btn" onClick={() => setPaused(!paused)}>
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button className="tp-btn" onClick={() => setStage('idle')}>Stop</button>
          </div>
        </>
      )}

      {stage === 'done' && (
        <>
          <strong>Well done!</strong>
          <span>{exercise.name}: {sets} sets, {sets * work} seconds of exercise.</span>
          <button className="tp-btn" onClick={start}>Repeat</button>
        </>
      )}
    </div>
  );
}

export default function TrainPage() {
  const [index, setIndex] = useState<number | null>(null);

  if (index === null) {
    return (
      <div className="tp tp-list" translate="no">
        <style>{styles}</style>
        {exercises.map((ex, i) => (
          <button key={ex.id} className="tp-card" onClick={() => setIndex(i)}>
            <strong>{ex.name}</strong>
            <small>{ex.category} · {ex.difficulty}</small>
          </button>
        ))}
      </div>
    );
  }

  const exercise = exercises[index];

  return (
    <div className="tp" translate="no">
      <style>{styles}</style>
      <button className="tp-btn" onClick={() => setIndex(null)}>All exercises</button>

      <Player key={exercise.id} exercise={exercise} />

      {exercise.id === 'squats' && (<><h2>Squats</h2><SquatAnimation /><p><strong>3 × 12 reps · 40 sec per set · 45 sec rest</strong></p></>)}
      {exercise.id === 'push-ups' && (<><h2>Push-ups</h2><PushUpAnimation /><p><strong>3 × 10 reps · 35 sec per set · 60 sec rest</strong></p></>)}
      <MoreExercises only={exercise.name} />

      <h3>How to do it</h3>
      <ol>{exercise.instructions.map((s) => <li key={s}>{s}</li>)}</ol>
      <h3>Common mistakes</h3>
      <ul>{exercise.commonMistakes.map((s) => <li key={s}>{s}</li>)}</ul>

      <div className="tp-row" style={{ marginTop: '20px' }}>
        {index > 0 && <button className="tp-btn" onClick={() => setIndex(index - 1)}>Previous</button>}
        {index < exercises.length - 1 && <button className="tp-btn" onClick={() => setIndex(index + 1)}>Next</button>}
      </div>
    </div>
  );
}
