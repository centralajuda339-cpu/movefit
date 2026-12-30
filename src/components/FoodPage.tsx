import { useState } from 'react';
import MealCalculator from './MealCalculator';

const styles = `
.fp { margin-top: 24px; width: 100%; max-width: 500px; display: flex; flex-direction: column; gap: 20px; }
.fp-card { box-sizing: border-box; border-radius: 16px; overflow: hidden; background: #102B43;
  border: 1px solid rgba(255,255,255,0.08); color: #F4F7FB; }
.fp-card img { display: block; width: 100%; height: 220px; object-fit: cover; }
.fp-body { padding: 16px; }
.fp-body h2 { margin: 0 0 12px; font-size: 20px; }
.fp-macros { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; text-align: center; }
.fp-macros div { padding: 8px 2px; border-radius: 10px; background: #071426; }
.fp-macros strong { display: block; }
.fp-macros small, .fp-note { color: #9aabbd; font-size: 12px; }
.fp-btn { margin-top: 12px; padding: 12px 24px; border: 0; border-radius: 12px; background: #A3F36B;
  color: #071426; font: inherit; font-weight: 700; cursor: pointer; }
.fp li { margin-bottom: 6px; }
.fp ul, .fp ol { margin: 0 0 16px; padding-left: 22px; }
`;

const recipes = [
  {
    name: 'Healthy Grilled Chicken with Vegetables',
    image: 'https://images.pexels.com/photos/1247677/pexels-photo-1247677.jpeg?cs=tinysrgb&dpr=1&w=500',
    macros: [['340', 'kcal'], ['39 g', 'Protein'], ['13 g', 'Carbs'], ['14 g', 'Fat']],
    ingredients: [
      '150 g chicken breast',
      '250 g mixed vegetables (baby marrow, green beans, peppers)',
      '2 teaspoons olive oil',
      '1 clove garlic, crushed',
      'Lemon juice, salt, pepper and paprika to taste',
    ],
    steps: [
      'Season the chicken with garlic, lemon juice, paprika, salt, pepper and half the oil.',
      'Grill on a hot pan for 6 to 8 minutes per side, until cooked through with no pink inside.',
      'Toss the vegetables in the remaining oil and grill until tender but still crisp.',
      'Rest the chicken for 3 minutes, slice and serve with the vegetables.',
    ],
  },
  {
    name: 'Healthy Avocado Toast with Eggs',
    image: 'https://images.pexels.com/photos/824635/pexels-photo-824635.jpeg?cs=tinysrgb&dpr=1&w=500',
    macros: [['355', 'kcal'], ['18 g', 'Protein'], ['24 g', 'Carbs'], ['21 g', 'Fat']],
    ingredients: [
      '1 slice whole-grain bread',
      'Half a medium avocado',
      '2 large eggs',
      'Lemon juice, salt, pepper and chilli flakes to taste',
    ],
    steps: [
      'Boil the eggs for 7 minutes, then cool them in cold water and peel.',
      'Toast the bread.',
      'Mash the avocado with lemon juice, salt and pepper and spread it on the toast.',
      'Halve the eggs, place them on top and sprinkle with chilli flakes.',
    ],
  },
];

export default function FoodPage() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="fp" translate="no">
      <style>{styles}</style>
      <MealCalculator />
      {recipes.map((r) => (
        <article key={r.name} className="fp-card">
          <img src={r.image} alt={r.name} />
          <div className="fp-body">
            <h2>{r.name}</h2>
            <div className="fp-macros">
              {r.macros.map(([value, label]) => (
                <div key={label}><strong>{value}</strong><small>{label}</small></div>
              ))}
            </div>
            <button className="fp-btn" onClick={() => setOpen(open === r.name ? null : r.name)}>
              {open === r.name ? 'Hide recipe' : 'View recipe'}
            </button>
            {open === r.name && (
              <>
                <h3>Ingredients</h3>
                <ul>{r.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
                <h3>Method</h3>
                <ol>{r.steps.map((s) => <li key={s}>{s}</li>)}</ol>
              </>
            )}
          </div>
        </article>
      ))}
      <p className="fp-note">Nutrition values are estimates per serving and vary with ingredients and portion size.</p>
    </div>
  );
}
