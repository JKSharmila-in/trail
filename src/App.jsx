import { NavLink, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Form from './pages/Form';
import About from './pages/About';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/form', label: 'Export Form' },
  { path: '/about', label: 'About' }
];

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand-row">
          <a className="brand-link" href="/">Trail</a>
          <nav className="site-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="page-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/form" element={<Form />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}
