import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="panel">
      <div className="space-y-6">
        <div className="space-y-4">
          <p className="section-copy code-chip">Static React + CSS</p>
          <h1 className="section-title">Three React pages with local CSV export.</h1>
          <p className="section-copy">
            This React app uses client-side routing and a clean CSS theme. Navigate between the home page, export form, and about page to see the site structure in action.
          </p>
        </div>

        <div className="card-grid">
          <Link to="/form" className="nav-card">
            <p className="nav-card-title">Export Form</p>
            <p className="nav-card-copy">Enter user details, save rows in browser storage, and download output.csv.</p>
          </Link>
          <Link to="/about" className="nav-card">
            <p className="nav-card-title">About</p>
            <p className="nav-card-copy">Learn how the React pages work and how to deploy the finished app to GitHub Pages.</p>
          </Link>
        </div>

        <section className="panel">
          <h2 className="section-title">What you get</h2>
          <ul className="bullet-list">
            <li><strong>React Router navigation</strong> for smooth page transitions.</li>
            <li><strong>Reusable UI</strong> with a dark theme and responsive layout.</li>
            <li><strong>CSV export</strong> that works entirely in the browser.</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
