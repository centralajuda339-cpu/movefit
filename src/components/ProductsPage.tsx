const styles = `
.pp { margin-top: 24px; width: 100%; max-width: 500px; display: flex; flex-direction: column; gap: 20px; }
.pp-card { position: relative; border-radius: 16px; overflow: hidden; background: #102B43; color: #F4F7FB;
  border: 1px solid rgba(255,255,255,0.08); }
.pp-card.best { border: 2px solid #A3F36B; }
.pp-card img { display: block; width: 100%; aspect-ratio: 1 / 1; object-fit: cover; }
.pp-badge { position: absolute; top: 12px; right: 12px; padding: 8px 14px; border-radius: 20px;
  background: #e11d48; color: #fff; font-weight: 800; }
.pp-body { padding: 16px; }
.pp-body h2 { margin: 0 0 6px; font-size: 20px; }
.pp-price { font-size: 26px; font-weight: 800; color: #A3F36B; }
.pp-price s { margin-left: 8px; font-size: 16px; color: #9aabbd; }
.pp-btn { display: block; margin-top: 12px; padding: 14px; border-radius: 12px; background: #A3F36B;
  color: #071426; text-align: center; text-decoration: none; font-weight: 800; }
.pp-note { color: #9aabbd; font-size: 12px; }
`;

const products = [
  {
    name: 'Complete SA Kitchen Vault (4-Pack)',
    text: 'All 4 guides in one bundle: juices, shakes, batch meals and snacks.',
    price: 189,
    oldPrice: 236,
    image: '/images/capa%205.png',
    link: 'https://checkout.escalepay.com/4149911',
    button: 'Get all 4 and save R47',
  },
  {
    name: 'Fresh Juice Guide',
    text: 'Colourful juice recipes to make at home.',
    price: 59,
    image: '/images/capa%201.jpg',
    link: 'https://checkout.escalepay.com/9004048',
  },
  {
    name: 'Protein Shake Guide',
    text: 'Simple shake recipes for busy days.',
    price: 59,
    image: '/images/capa%202.jpg',
    link: 'https://checkout.escalepay.com/8235432',
  },
  {
    name: 'Batch Meals Guide',
    text: 'Cook once and have meals ready for the week.',
    price: 59,
    image: '/images/capa%203.jpg',
    link: 'https://checkout.escalepay.com/9681691',
  },
  {
    name: 'Snack & Lunchbox Pack',
    text: 'Desk-to-dinner ideas for work and home.',
    price: 59,
    image: '/images/capa%204.jpg',
    link: 'https://checkout.escalepay.com/5822424',
  },
];

export default function ProductsPage() {
  return (
    <div className="pp" translate="no">
      <style>{styles}</style>
      {products.map((p) => (
        <article key={p.name} className={`pp-card ${p.oldPrice ? 'best' : ''}`}>
          <img src={p.image} alt={p.name} />
          {p.oldPrice && <span className="pp-badge">SAVE 20%</span>}
          <div className="pp-body">
            <h2>{p.name}</h2>
            <p>{p.text}</p>
            <div className="pp-price">
              R{p.price}
              {p.oldPrice && <s>R{p.oldPrice}</s>}
            </div>
            <a className="pp-btn" href={p.link} target="_blank" rel="noopener noreferrer">
              {p.button || 'Buy now'}
            </a>
          </div>
        </article>
      ))}
      <p className="pp-note">Digital products. Results vary; these guides are not medical advice.</p>
    </div>
  );
}
