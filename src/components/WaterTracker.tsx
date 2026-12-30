import { useState } from 'react';

const styles = `
.wt { margin: 20px 0; padding: 16px; border-radius: 16px; background: #102B43; color: #F4F7FB; }
.wt h2 { margin: 0 0 8px; }
.wt-bar { height: 14px; border-radius: 8px; background: #071426; overflow: hidden; }
.wt-fill { height: 100%; background: #A3F36B; transition: width 0.3s; }
.wt-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.wt button { padding: 10px 16px; border: 0; border-radius: 12px; background: #A3F36B; color: #071426;
  font: inherit; font-weight: 700; cursor: pointer; }
.wt input { width: 110px; padding: 10px; border-radius: 12px; border: 1px solid #2c4a66;
  background: #071426; color: #F4F7FB; font: inherit; }
.wt small { color: #9aabbd; }
`;

type Data = { goal: number; days: Record<string, number> };

const KEY = 'movefit-water';

const load = (): Data => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved) return saved;
  } catch {
    // start empty
  }
  return { goal: 2000, days: {} };
};

const litres = (ml: number) => `${(ml / 1000).toFixed(2)} L`;

export default function WaterTracker() {
  const [data, setData] = useState<Data>(load);
  const [custom, setCustom] = useState('');

  const today = new Date().toLocaleDateString('en-CA');
  const drunk = data.days[today] || 0;
  const history = Object.entries(data.days)
    .filter(([day]) => day !== today)
    .sort()
    .reverse()
    .slice(0, 7);

  const store = (next: Data) => {
    setData(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      // storage not available
    }
  };

  const add = (ml: number) =>
    store({ ...data, days: { ...data.days, [today]: Math.max(0, drunk + ml) } });

  return (
    <section className="wt" translate="no">
      <style>{styles}</style>
      <h2>Water today</h2>
      <p>
        <strong>{drunk} ml</strong> of {litres(data.goal)} ·{' '}
        {drunk >= data.goal ? 'Goal reached!' : `${data.goal - drunk} ml left`}
      </p>
      <div className="wt-bar">
        <div className="wt-fill" style={{ width: `${Math.min(100, (drunk / data.goal) * 100)}%` }} />
      </div>

      <div className="wt-row">
        <button onClick={() => add(250)}>+250 ml</button>
        <button onClick={() => add(500)}>+500 ml</button>
        <button onClick={() => add(-250)}>−250 ml</button>
      </div>

      <div className="wt-row">
        <input type="number" inputMode="numeric" placeholder="ml" value={custom}
          onChange={(e) => setCustom(e.target.value)} />
        <button onClick={() => { if (Number(custom) > 0) add(Number(custom)); setCustom(''); }}>
          Add amount
        </button>
      </div>

      <div className="wt-row" style={{ alignItems: 'center' }}>
        <small>Daily goal:</small>
        <button onClick={() => store({ ...data, goal: Math.max(500, data.goal - 250) })}>−</button>
        <strong>{litres(data.goal)}</strong>
        <button onClick={() => store({ ...data, goal: Math.min(5000, data.goal + 250) })}>+</button>
      </div>

      {history.length > 0 && (
        <>
          <h3>History</h3>
          {history.map(([day, ml]) => (
            <p key={day}><small>{day}</small> · {litres(ml)}</p>
          ))}
        </>
      )}
    </section>
  );
}
