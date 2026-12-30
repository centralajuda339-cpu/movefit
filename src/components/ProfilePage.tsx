import { useState } from 'react';

const styles = `
.pf { margin-top: 24px; width: 100%; max-width: 500px; display: flex; flex-direction: column; gap: 16px; }
.pf-card { display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 16px;
  background: #102B43; color: #F4F7FB; border: 1px solid rgba(255,255,255,0.08); }
.pf label { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: #9aabbd; }
.pf input, .pf select { width: 100%; padding: 12px; border-radius: 10px; border: 1px solid #2c4a66;
  background: #071426; color: #F4F7FB; font: inherit; font-size: 16px; }
.pf button { padding: 14px; border: 0; border-radius: 12px; background: #A3F36B; color: #071426;
  font: inherit; font-weight: 800; }
`;

const empty = { name: '', goal: 'Stay active', units: 'metric', weight: '', height: '' };

const read = (key: string, fallback: any) => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback;
  } catch {
    return fallback;
  }
};

const convert = (value: string, factor: number) =>
  value ? String(Math.round(Number(value) * factor * 10) / 10) : '';

export default function ProfilePage() {
  const [profile, setProfile] = useState(() => ({ ...empty, ...read('movefit-profile', {}) }));
  const [message, setMessage] = useState('');

  const water = read('movefit-water', { days: {} });
  const meals = read('movefit-meals', []);
  const waterDays = Object.entries(water.days as Record<string, number>).sort().reverse().slice(0, 7);
  const metric = profile.units === 'metric';

  const change = (field: string, value: string) => {
    setProfile({ ...profile, [field]: value });
    setMessage('');
  };

  const changeUnits = (units: string) => {
    if (units === profile.units) return;
    const toImperial = units === 'imperial';
    setProfile({
      ...profile,
      units,
      weight: convert(profile.weight, toImperial ? 2.20462 : 1 / 2.20462),
      height: convert(profile.height, toImperial ? 1 / 2.54 : 2.54),
    });
    setMessage('');
  };

  const save = () => {
    try {
      localStorage.setItem('movefit-profile', JSON.stringify(profile));
      setMessage('Profile saved.');
    } catch {
      setMessage('Could not save on this browser.');
    }
  };

  return (
    <div className="pf" translate="no">
      <style>{styles}</style>

      <div className="pf-card">
        <h2>{profile.name ? `Hi, ${profile.name}` : 'Your details'}</h2>
        <label>Name
          <input value={profile.name} onChange={(e) => change('name', e.target.value)} />
        </label>
        <label>Goal
          <select value={profile.goal} onChange={(e) => change('goal', e.target.value)}>
            <option>Stay active</option>
            <option>Improve fitness</option>
            <option>Build strength</option>
            <option>Lose fat</option>
          </select>
        </label>
        <label>Units
          <select value={profile.units} onChange={(e) => changeUnits(e.target.value)}>
            <option value="metric">Metric (kg, cm)</option>
            <option value="imperial">Imperial (lb, in)</option>
          </select>
        </label>
        <label>Weight ({metric ? 'kg' : 'lb'}), optional
          <input type="number" inputMode="decimal" value={profile.weight}
            onChange={(e) => change('weight', e.target.value)} />
        </label>
        <label>Height ({metric ? 'cm' : 'in'}), optional
          <input type="number" inputMode="decimal" value={profile.height}
            onChange={(e) => change('height', e.target.value)} />
        </label>
        <button onClick={save}>Save profile</button>
        {message && <p>{message}</p>}
      </div>

      <div className="pf-card">
        <h2>History</h2>
       <p>Meals saved: {meals.length}</p>
<p>Workouts completed: {read('movefit-workouts', []).length}</p>
{read('movefit-workouts', []).slice(0, 7).map((w: any, i: number) => (
  <p key={i}>{w.date}: {w.name}</p>
))}
        {waterDays.length === 0 ? (
          <p>No water recorded yet.</p>
        ) : (
          waterDays.map(([day, ml]) => <p key={day}>{day}: {(ml / 1000).toFixed(2)} L of water</p>)
        )}
      </div>
    </div>
  );
}
