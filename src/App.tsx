import { useState } from 'react';
import {
  Home,
  Dumbbell,
  Utensils,
  ShoppingBag,
  User,
  Flame,
  Clock,
  Droplets,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

// Importações das animações
import SquatAnimation from './components/exercises/SquatAnimation';
import PushUpAnimation from './components/exercises/PushUpAnimation';
import MoreExercises from './components/exercises/MoreExercises';

const navigation = [
  { name: 'Home', icon: Home },
  { name: 'Train', icon: Dumbbell },
  { name: 'Food', icon: Utensils },
  { name: 'Products', icon: ShoppingBag },
  { name: 'Profile', icon: User }
];

// Séries, repetições, tempo e descanso
function ExerciseInfo({ sets, time, rest }: { sets: string; time: string; rest: string }) {
  return (
    <div className="stats-grid" style={{ marginTop: '16px' }}>
      <div className="stat-card">
        <span className="stat-label">Sets × Reps</span>
        <strong>{sets}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Time per set</span>
        <strong>{time}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Rest</span>
        <strong>{rest}</strong>
      </div>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState('Home');
  const [menuOpen, setMenuOpen] = useState(false);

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
                  <strong>0 min</strong>
                  <small>Your journey starts here</small>
                </div>

                <div className="stat-card">
                  <div className="stat-icon water-bg"><Droplets size={21} /></div>
                  <span className="stat-label">Water</span>
                  <strong>0 glasses</strong>
                  <small>Stay hydrated</small>
                </div>
              </section>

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
          ) : activePage === 'Train' ? (
            <section className="placeholder-page">
              <span className="eyebrow">YOUR WORKOUT SPACE</span>
              <h1>Let's <span className="lime">train.</span></h1>
              <p>Learn each movement and train at your own pace.</p>

              {/* EXERCISE 1: SQUATS */}
              <div style={{ marginTop: '28px', maxWidth: '500px' }}>
                <h2>Squats</h2>
                <p>Lower your hips and bend your knees, then return to standing.</p>
                <SquatAnimation />
                <ExerciseInfo sets="3 × 12" time="40 sec" rest="45 sec" />
              </div>

              {/* EXERCISE 2: PUSH-UPS */}
              <div style={{ marginTop: '40px', maxWidth: '500px' }}>
                <h2>Push-ups</h2>
                <p>Keep your body straight and lower your chest towards the floor.</p>
                <PushUpAnimation />
                <ExerciseInfo sets="3 × 10" time="35 sec" rest="60 sec" />
              </div>

              {/* EXERCISES 3 TO 8 */}
              <MoreExercises />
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
