import { useEffect, useState } from 'react';
import {
  Home,
  Dumbbell,
  Utensils,
  ShoppingBag,
  User,
  Flame,
  Clock,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

import TrainPage from './components/TrainPage';
import FoodPage from './components/FoodPage';
import WaterTracker from './components/WaterTracker';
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

function workoutMinutes() {
  try {
    const list = JSON.parse(localStorage.getItem('movefit-workouts') || '[]');
    const today = new Date().toLocaleDateString('en-CA');
    const seconds = list
      .filter((w: { date: string }) => w.date === today)
      .reduce((sum: number, w: { seconds: number }) => sum + w.seconds, 0);
    return Math.round(seconds / 60);
  } catch {
    return 0;
  }
}
export default function App() {
  const [activePage, setActivePage] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
  window.scrollTo(0, 0);
  document.querySelectorAll('.main-content, .page-content').forEach((el) => el.scrollTo(0, 0));
}, [activePage]);

  return (
    <div className="app-shell">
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
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? 'active' : ''}`}
                onClick={() => {
                  setActivePage(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={20} />
                <span>{item.name}</span>
                {activePage === item.name && <span className="active-dot" />}
              </button>
            );
          })}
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

      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)} />
      )}

      <PromoPopup
  blocked={activePage === 'Train' || activePage === 'Products'}
  onView={() => setActivePage('Products')}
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
          {activePage === 'Home' ? (
            <>
              <section className="welcome-section">
                <div>
                  <span className="eyebrow">YOUR FITNESS JOURNEY</span>
                  <h1>Let's get <span className="lime">moving.</span></h1>
                  <p>Every step counts. Make today yours.</p>
                </div>
                <div className="welcome-symbol">
                  <Dumbbell size={54} />
                </div>
              </section>

              <section className="section-heading">
                <div>
                  <span className="eyebrow">YOUR DAILY OVERVIEW</span>
                  <h2>Today at a glance</h2>
                </div>
                <span className="today-label">YOUR DAY</span>
              </section>

              <section className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon lime-bg"><Flame size={21} /></div>
                  <span className="stat-label">Activity</span>
                  <strong>Let's start</strong>
                  <small>Build your daily routine</small>
                </div>

                <div className="stat-card">
                  <div className="stat-icon blue-bg"><Clock size={21} /></div>
                  <span className="stat-label">Workout time</span>
                  <strong>{workoutMinutes()} min</strong>
                  <small>Your journey starts here</small>
                </div>
              </section>

              <WaterTracker />

              <section className="workout-card">
                <div className="workout-copy">
                  <span className="eyebrow">READY WHEN YOU ARE</span>
                  <h2>Start with movement.</h2>
                  <p>Discover simple home exercises and move at your own pace.</p>
                  <button
                    className="primary-button"
                    onClick={() => setActivePage('Train')}
                  >
                    Explore workouts <ChevronRight size={18} />
                  </button>
                </div>
                <div className="workout-art">
                  <Dumbbell size={75} strokeWidth={1.2} />
                </div>
              </section>

              <section className="bottom-message">
                <span className="lime">✦</span>
                Progress is built one day at a time.
              </section>
            </>
          ) : activePage === 'Food' ? (
            <section className="placeholder-page">
              <span className="eyebrow">EAT WELL</span>
              <h1>Healthy <span className="lime">food.</span></h1>
              <p>Two free recipes to get you started.</p>
              <FoodPage />
            </section>
      ) : activePage === 'Products' ? (
  <section className="placeholder-page">
    <span className="eyebrow">MOVEFIT SHOP</span>
    <h1>Our <span className="lime">guides.</span></h1>
    <p>Digital recipe guides for everyday eating.</p>
    <ProductsPage />
  </section>
          ) : activePage === 'Profile' ? (
  <section className="placeholder-page">
    <span className="eyebrow">YOUR ACCOUNT</span>
    <h1>Your <span className="lime">profile.</span></h1>
    <p>Your details stay on this device.</p>
    <ProfilePage />
  </section>
          ) : activePage === 'Train' ? (
            <section className="placeholder-page">
              <span className="eyebrow">YOUR WORKOUT SPACE</span>
              <h1>Let's <span className="lime">train.</span></h1>
              <p>Choose an exercise and train at your own pace.</p>
              <TrainPage />
            </section>
          ) : (
            <section className="placeholder-page">
              <span className="eyebrow">MOVEFIT</span>
              <h1>{activePage}</h1>
              <p>This section will be developed in a later phase.</p>
              <button className="primary-button" onClick={() => setActivePage('Home')}>
                Back to Home <ChevronRight size={18} />
              </button>
            </section>
          )}
        </div>

        <nav className="mobile-nav">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={activePage === item.name ? 'mobile-active' : ''}
                onClick={() => setActivePage(item.name)}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
      </main>
    </div>
  );
}
