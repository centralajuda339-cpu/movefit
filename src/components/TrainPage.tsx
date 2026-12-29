import { useEffect, useState } from 'react';
import { exercises, Exercise } from '../data/exercises';
import SquatAnimation from './exercises/SquatAnimation';
import PushUpAnimation from './exercises/PushUpAnimation';
import MoreExercises from './exercises/MoreExercises';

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

function Player({ exercise }: { exercise: Exercise }) {
  const [sets, work, rest] = plan[exercise.id];
  const [stage, setStage] = useState<Stage>('idle');
  const [set, setSet] = useState(1);
  const [left, setLeft] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = stage === 'ready' || stage === 'work' || stage === 'rest';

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
        else setStage('done');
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
    <div className="stat-card" style={{ marginTop: '16px', textAlign: 'center', alignItems: 'center' }}>
      {stage === 'idle' && (
        <button className="primary-button" onClick={start}>Start</button>
      )}

      {running && (
        <>
          <span className="stat-label">
            {paused ? 'Paused' : labels[stage as keyof typeof labels]} · Set {set} of {sets}
          </span>
          <strong style={{ fontSize: '56px' }}>{left}</strong>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <button className="primary-button" onClick={() => setPaused(!paused)}>
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button className="primary-button" onClick={() => setStage('idle')}>Stop</button>
          </div>
        </>
      )}

      {stage === 'done' && (
        <>
          <strong>Well done!</strong>
          <p>{exercise.name}: {sets} sets, {sets * work} seconds of exercise.</p>
          <button className="primary-button" onClick={start}>Repeat</button>
        </>
      )}
    </div>
  );
}

export default function TrainPage() {
  const [index, setIndex] = useState<number | null>(null);

  if (index === null) {
    return (
      <div style={{ display: 'grid', gap: '12px', marginTop: '24px', maxWidth: '500px' }}>
        {exercises.map((ex, i) => (
          <button
            key={ex.id}
            className="stat-card"
            style={{ textAlign: 'left', color: 'inherit', cursor: 'pointer' }}
            onClick={() => setIndex(i)}
          >
            <strong>{ex.name}</strong>
            <span className="stat-label">{ex.category} · {ex.difficulty}</span>
          </button>
        ))}
      </div>
    );
  }

  const exercise = exercises[index];

  return (
    <div style={{ marginTop: '24px', maxWidth: '500px' }}>
      <button className="primary-button" onClick={() => setIndex(null)}>All exercises</button>

      <Player key={exercise.id} exercise={exercise} />

      {exercise.id === 'squats' && (<><h2>Squats</h2><SquatAnimation /><p><strong>3 × 12 reps · 40 sec per set · 45 sec rest</strong></p></>)}
{exercise.id === 'push-ups' && (<><h2>Push-ups</h2><PushUpAnimation /><p><strong>3 × 10 reps · 35 sec per set · 60 sec rest</strong></p></>)}
      <MoreExercises only={exercise.name} />

      <h3>How to do it</h3>
      <ol>{exercise.instructions.map((s) => <li key={s}>{s}</li>)}</ol>
      <h3>Common mistakes</h3>
      <ul>{exercise.commonMistakes.map((s) => <li key={s}>{s}</li>)}</ul>

      <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
        {index > 0 && (
          <button className="primary-button" onClick={() => setIndex(index - 1)}>Previous</button>
        )}
        {index < exercises.length - 1 && (
          <button className="primary-button" onClick={() => setIndex(index + 1)}>Next</button>
        )}
      </div>
    </div>
  );
}
