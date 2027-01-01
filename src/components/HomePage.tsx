import WaterTracker from './WaterTracker';
import { exercises } from '../data/exercises';

const styles = `
.hm { display: flex; flex-direction: column; gap: 20px; }
.hm h1 { text-transform: capitalize; }
.hm-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.hm-card { padding: 16px; border-radius: 16px; background: #102B43; color: #F4F7FB;
  border: 1px solid rgba(255,255,255,0.08); }
.hm-card small { display: block; color: #9aabbd; }
.hm-card strong { display: block; font-size: 24px; color: #A3F36B; }
.hm .wt { margin: 0; }
.hm-btn { margin-top: 12px; padding: 12px 20px; border: 0; border-radius: 12px; background: #A3F36B;
  color: #071426; font: inherit; font-weight: 800; cursor: pointer; }
.hm-action { padding: 18px 8px; border-radius: 16px; border: 1px solid rgba(163,243,107,0.3);
  background: #0c2036; color: #F4F7FB; font: inherit; font-weight: 700; cursor: pointer; }
`;

const tips = [
  'Warm up for a few minutes before you train.',
  'Keep a water bottle where you can see it.',
  'Good form matters more than speed.',
  'A short workout is better than none.',
  'Add vegetables to one more meal today.',
  'Rest days help your body recover.',
  'Plan tomorrow’s workout time tonight.',
];

const read = (key: string, fallback: any) => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback;
  } catch {
    return fallback;
  }
};

const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
};

export default function HomePage({ go }: { go: (page: string) => void }) {
  const name: string = read('movefit-profile', {}).name || '';
  const workouts: { date: string; seconds: number }[] = read('movefit-workouts', []);
  const meals: { date: string; kcal: number }[] = read('movefit-meals', []);

  const today = daysAgo(0).toLocaleDateString('en-CA');
  const active = new Set(workouts.map((w) => w.date));
  const minutes = (list: typeof workouts) => Math.round(list.reduce((s, w) => s + w.seconds, 0) / 60);

  // Streak: days in a row, ending today or yesterday
  let streak = 0;
  let i = active.has(today) ? 0 : 1;
  while (active.has(daysAgo(i).toLocaleDateString('en-CA'))) {
    streak++;
    i++;
  }

  const week = Array.from({ length: 7 }, (_, n) => daysAgo(n).toLocaleDateString('en-CA'));
  const weekList = workouts.filter((w) => week.includes(w.date));
  const calories = meals
    .filter((m) => m.date === new Date().toDateString())
    .reduce((s, m) => s + m.kcal, 0);

  const dayNumber = Math.floor(Date.now() / 86400000);
  const pick = exercises[dayNumber % exercises.length];

  return (
    <div className="hm" translate="no">
      <style>{styles}</style>

      <section className="welcome-section" style={{ marginBottom: 0 }}>
        <div>
          <span className="eyebrow">YOUR FITNESS JOURNEY</span>
          <h1>{name ? `Hi, ${name}.` : <>Let’s get <span className="lime">moving.</span></>}</h1>
          <p>Every step counts. Make today yours.</p>
        </div>
      </section>

      <div className="hm-grid">
        <div className="hm-card"><small>Streak</small><strong>{streak} {streak === 1 ? 'day' : 'days'}</strong></div>
        <div className="hm-card">
          <small>Workout today</small>
          <strong>{minutes(workouts.filter((w) => w.date === today))} min</strong>
        </div>
        <div className="hm-card"><small>Calories logged</small><strong>{calories} kcal</strong></div>
        <div className="hm-card"><small>Workouts this week</small><strong>{weekList.length}</strong></div>
      </div>

      <div className="hm-card">
        <small>Today’s suggested exercise</small>
        <h2>{pick.name}</h2>
        <small>{pick.category} · {pick.difficulty} · {pick.duration}</small>
        <button className="hm-btn" onClick={() => go('Train')}>Go to Train</button>
      </div>

      <WaterTracker />

      <div className="hm-card">
        <small>Last 7 days</small>
        {weekList.length === 0 ? (
          <p>No workouts yet. Finish your first one to see your progress.</p>
        ) : (
          <p>
            {new Set(weekList.map((w) => w.date)).size} active days · {minutes(weekList)} minutes of exercise
          </p>
        )}
      </div>

      <div className="hm-card"><small>Tip of the day</small><p>{tips[dayNumber % tips.length]}</p></div>

      <div className="hm-grid">
        <button className="hm-action" onClick={() => go('Train')}>💪 Start training</button>
        <button className="hm-action" onClick={() => go('Food')}>🍽️ Add a meal</button>
        <button className="hm-action" onClick={() => go('Products')}>📘 Recipe guides</button>
        <button className="hm-action" onClick={() => go('Profile')}>👤 My profile</button>
      </div>
    </div>
  );
}
