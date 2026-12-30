import { useState } from 'react';

const styles = `
.mc-photo { position: relative; display: inline-block; }
.mc-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin: 16px 0 4px; }
.mc-chip { padding: 10px 4px; border-radius: 12px; border: 2px solid transparent; background: #071426;
  color: #F4F7FB; font: inherit; font-size: 12px; cursor: pointer; }
.mc-chip span { display: block; font-size: 26px; }
.mc-chip.on { border-color: #A3F36B; background: #1b3d2f; }
.mc-btn:disabled { opacity: 0.4; cursor: default; }
.mc-entry { display: flex; justify-content: space-between; align-items: center; gap: 8px;
  padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
.mc-del { background: none; border: 0; color: #9aabbd; font-size: 18px; cursor: pointer; }
`;

// [icon, name, reference portion, kcal, protein, carbs, fat]
const foods: [string, string, string, number, number, number, number][] = [
  ['🍗', 'Chicken', '120 g', 198, 37, 0, 4],
  ['🥩', 'Beef', '120 g', 260, 31, 0, 15],
  ['🐟', 'Fish', '120 g', 110, 23, 0, 2],
  ['🥚', 'Eggs', '2 eggs', 143, 13, 1, 10],
  ['🫘', 'Beans', '150 g', 190, 13, 34, 1],
  ['🍚', 'Rice', '150 g', 195, 4, 42, 1],
  ['🌽', 'Pap', '200 g', 220, 5, 46, 2],
  ['🥔', 'Potatoes', '150 g', 130, 3, 30, 0],
  ['🍝', 'Pasta', '150 g', 235, 9, 46, 2],
  ['🍞', 'Bread', '2 slices', 160, 7, 28, 2],
  ['🥦', 'Vegetables', '150 g', 60, 3, 11, 0],
  ['🥗', 'Salad', '100 g', 20, 1, 4, 0],
  ['🥑', 'Avocado', 'half', 160, 2, 9, 15],
  ['🧀', 'Cheese', '30 g', 120, 7, 0, 10],
  ['🫒', 'Cooking oil', '1 tbsp', 120, 0, 0, 14],
  ['🍌', 'Banana', '1 medium', 105, 1, 27, 0],
  ['🍎', 'Apple', '1 medium', 95, 0, 25, 0],
  ['🥫', 'Chakalaka', '100 g', 80, 2, 10, 4],
];

type Meal = { id: number; date: string; items: string[]; kcal: number; protein: number; carbs: number; fat: number };

const KEY = 'movefit-meals';

const loadMeals = (): Meal[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
};

export default function MealCalculator() {
  const [photo, setPhoto] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [show, setShow] = useState(false);
  const [meals, setMeals] = useState<Meal[]>(loadMeals);

  const toggle = (name: string) => {
    setShow(false);
    setSelected(selected.includes(name) ? selected.filter((n) => n !== name) : [...selected, name]);
  };

  const chosen = foods.filter((f) => selected.includes(f[1]));
  const total = (i: 3 | 4 | 5 | 6) => chosen.reduce((sum, f) => sum + f[i], 0);

  const store = (list: Meal[]) => {
    setMeals(list);
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
      // storage not available on this browser
    }
  };

  const save = () => {
    store([
      { id: Date.now(), date: new Date().toDateString(), items: selected,
        kcal: total(3), protein: total(4), carbs: total(5), fat: total(6) },
      ...meals,
    ]);
    setSelected([]);
    setPhoto('');
    setShow(false);
  };

  const today = meals.filter((m) => m.date === new Date().toDateString());

  return (
    <>
      <article className="fp-card">
        <style>{styles}</style>
        {photo && <img src={photo} alt="Your meal" />}
        <div className="fp-body">
          <h2>Meal calculator</h2>
          <label className="fp-btn mc-photo">
            📷 {photo ? 'Change photo' : 'Add meal photo'}
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setPhoto(URL.createObjectURL(file));
              }}
            />
          </label>

          <p className="fp-note">The photo is only a visual record. Tap what is on your plate.</p>

          <div className="mc-grid">
            {foods.map(([icon, name, portion]) => (
              <button
                key={name}
                className={`mc-chip ${selected.includes(name) ? 'on' : ''}`}
                aria-pressed={selected.includes(name)}
                onClick={() => toggle(name)}
              >
                <span>{icon}</span>
                {name}
                <br />
                <small>{portion}</small>
              </button>
            ))}
          </div>

          <button className="fp-btn mc-btn" disabled={chosen.length === 0} onClick={() => setShow(true)}>
            CALCULATE MY CALORIES
          </button>

          {show && chosen.length > 0 && (
            <>
              <h3>Estimated total</h3>
              <div className="fp-macros">
                <div><strong>{total(3)}</strong><small>kcal</small></div>
                <div><strong>{total(4)} g</strong><small>Protein</small></div>
                <div><strong>{total(5)} g</strong><small>Carbs</small></div>
                <div><strong>{total(6)} g</strong><small>Fat</small></div>
              </div>
              <p className="fp-note">Based on average reference portions. Your actual meal may differ.</p>
              <button className="fp-btn" onClick={save}>Save to diary</button>
            </>
          )}
        </div>
      </article>

      <article className="fp-card">
        <div className="fp-body">
          <h2>Food diary · Today</h2>
          {today.length === 0 ? (
            <p className="fp-note">No meals saved today.</p>
          ) : (
            <>
              <p><strong>{today.reduce((sum, m) => sum + m.kcal, 0)} kcal today</strong></p>
              {today.map((m) => (
                <div key={m.id} className="mc-entry">
                  <div>
                    {m.items.join(', ')}
                    <div className="fp-note">{m.kcal} kcal · P {m.protein} g · C {m.carbs} g · F {m.fat} g</div>
                  </div>
                  <button className="mc-del" aria-label="Delete meal"
                    onClick={() => store(meals.filter((x) => x.id !== m.id))}>✕</button>
                </div>
              ))}
            </>
          )}
        </div>
      </article>
    </>
  );
}
