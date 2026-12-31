import { useEffect, useState } from 'react';

const styles = `
.pop-bg { position: fixed; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center;
  padding: 16px; background: rgba(0,0,0,0.75); }
.pop { position: relative; width: 100%; max-width: 360px; max-height: 90vh; overflow-y: auto; padding: 18px;
  border-radius: 20px; background: #102B43; border: 2px solid #A3F36B; color: #F4F7FB; text-align: center; }
.pop img { width: 100%; max-height: 36vh; object-fit: contain; border-radius: 12px; margin: 10px 0; }
.pop-x { position: absolute; top: 8px; right: 8px; width: 40px; height: 40px; border: 0; border-radius: 50%;
  background: #071426; color: #fff; font-size: 20px; cursor: pointer; }
.pop-tag { display: inline-block; margin-top: 30px; padding: 6px 14px; border-radius: 20px; background: #e11d48;
  color: #fff; font-weight: 800; font-size: 13px; }
.pop h2 { margin: 10px 0 0; font-size: 22px; }
.pop-btn { display: block; margin: 12px 0 8px; padding: 14px; border-radius: 12px; background: #A3F36B;
  color: #071426; text-decoration: none; font-weight: 800; }
.pop-link { display: block; margin: 10px auto 0; padding: 4px; border: 0; background: none; color: #9aabbd;
  text-decoration: underline; font: inherit; font-size: 13px; cursor: pointer; }
`;

const KEY = 'movefit-has-bundle';

export default function PromoPopup({ blocked, onView }: { blocked: boolean; onView: () => void }) {
  const [ready, setReady] = useState(false);
  const [closed, setClosed] = useState(() => {
    try {
      return localStorage.getItem(KEY) === 'yes';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 30000);
    return () => window.clearTimeout(id);
  }, []);

  const close = () => setClosed(true);

  const alreadyBought = () => {
    close();
    try {
      localStorage.setItem(KEY, 'yes');
    } catch {
      // storage not available
    }
  };

  if (!ready || closed || blocked) return null;

  return (
    <div className="pop-bg" translate="no">
      <style>{styles}</style>
      <div className="pop" role="dialog" aria-modal="true" aria-label="Recipe bundle offer">
        <button className="pop-x" aria-label="Close" onClick={close}>✕</button>
        <span className="pop-tag">SAVE R47</span>
        <h2>Tired of asking “What should I eat?”</h2>
        <img src="/images/capa%205.png" alt="Complete SA Kitchen Vault (4-Pack)" />
        <p>Get 4 recipe guides: juices, shakes, batch meals and snacks.</p>
        <p><strong>All 4 for R189</strong> <s>R236</s></p>
        <a className="pop-btn" href="https://checkout.escalepay.com/4149911" target="_blank"
          rel="noopener noreferrer" onClick={close}>
          Yes, I want all 4
        </a>
        <button className="pop-link" onClick={() => { close(); onView(); }}>See each guide</button>
        <button className="pop-link" onClick={alreadyBought}>I already have the bundle</button>
      </div>
    </div>
  );
}
