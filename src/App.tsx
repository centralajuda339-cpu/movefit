import { useEffect, useState } from 'react';
import { Home, Dumbbell, Utensils, ShoppingBag, User, Flame, Menu, X } from 'lucide-react';

import HomePage from './components/HomePage';
import TrainPage from './components/TrainPage';
import FoodPage from './components/FoodPage';
import ProductsPage from './components/ProductsPage';
import ProfilePage from './components/ProfilePage';
import PromoPopup from './components/PromoPopup';

const navigation = [
  { name: 'Home', icon: Home },
  { name: 'Train', icon: Dumbbell },
  { name: 'Food', icon: Utensils },
  { name: 'Products', icon: ShoppingBag },
  { name: 'Profile', icon: User }
];

const headers: Record<string, { tag: string; title: string; accent: string; text: string }> = {
  Train: { tag: 'YOUR WORKOUT SPACE', title: 'Let’s', accent: 'train.', text: 'Choose an exercise and train at your own pace.' },
  Food: { tag: 'EAT WELL', title: 'Healthy', accent: 'food.', text: 'Calculate your meals and try two free recipes.' },
  Products: { tag: 'MOVEFIT SHOP', title: 'Our', accent: 'guides.', text: 'Digital recipe guides for everyday eating.' },
  Profile: { tag: 'YOUR ACCOUNT', title: 'Your', accent: 'profile.', text: 'Your details stay on this device.' },
};

export default function App() {
  const [activePage, setActivePage] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  const header = headers[activePage];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  const open = (page: string) => {
    setActivePage(page);
    setMenuOpen(false);
  };

  return (
    <div className="app-shell" translate="no">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">M</div>
          <span>MOVE<span className="lime">FIT</span></span>
          <button className="close-menu" onClick={() => setMenuOpen(false)}>
            <X size={21} />
          </button>
        </div>
        <div className="nav-label">MENU</div>
        <nav className="navigation">
          {navigation.map(({ name, icon: Icon }) => (
            <button key={name} className={`nav-item ${activePage === name ? 'active' : ''}`} onClick={() => open(name)}>
              <Icon size={20} />
              <span>{name}</span>
              {activePage === name && <span className="active-dot" />}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="motivation-card">
            <Flame size={24} className="lime" />
            <strong>Keep moving!</strong>
            <p>Small steps. Big changes.</p>
          </div>
          <p className="sidebar-tagline">Your body. Your pace.<br />Your journey.</p>
        </div>
      </aside>

      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}

      <PromoPopup
        blocked={activePage === 'Train' || activePage === 'Products'}
        onView={() => open('Products')}
      />

      <main className="main-content">
        <header className="topbar">
          <button className="menu-toggle" onClick={() => setMenuOpen(true)}>
            <Menu size={23} />
          </button>
          <div className="topbar-brand">MOVE<span className="lime">FIT</span></div>
          <div className="profile-avatar">U</div>
        </header>

        <div className="page-content">
          {!header ? (
            <HomePage go={open} />
          ) : (
            <section className="placeholder-page">
              <span className="eyebrow">{header.tag}</span>
              <h1>{header.title} <span className="lime">{header.accent}</span></h1>
              <p>{header.text}</p>
              {activePage === 'Train' && <TrainPage />}
              {activePage === 'Food' && <FoodPage />}
              {activePage === 'Products' && <ProductsPage />}
              {activePage === 'Profile' && <ProfilePage />}
            </section>
          )}
        </div>

        <nav className="mobile-nav">
          {navigation.map(({ name, icon: Icon }) => (
            <button key={name} className={activePage === name ? 'mobile-active' : ''} onClick={() => open(name)}>
              <Icon size={20} />
              <span>{name}</span>
            </button>
          ))}
        </nav>
      </main>
    </div>
  );
}
