export default function About() {
  return (
    <div className="panel">
      <div className="space-y-6">
        <div className="space-y-4">
          <p className="code-chip">About this project</p>
          <h1 className="section-title">React, CSS, and static deployment.</h1>
          <p className="section-copy">
            This project uses React Router for page navigation, pure CSS for styling, and browser APIs to generate a downloadable CSV file without server code.
          </p>
        </div>

        <div className="bullet-list">
          <li>
            <strong>Home</strong> — landing page with quick navigation.
          </li>
          <li>
            <strong>Export Form</strong> — add user data and download <code className="code-chip">output.csv</code>.
          </li>
          <li>
            <strong>About</strong> — deployment and behavior summary.
          </li>
        </div>

        <section className="panel">
          <h2 className="section-title">Deployment guide</h2>
          <p className="section-copy">
            Build the app with <code className="code-chip">npm run build</code> and deploy the output from the <code className="code-chip">dist/</code> folder to GitHub Pages or any static host.
          </p>
          <p className="section-copy">
            On GitHub Pages, the deployed site URL will be:<br />
            <span className="code-chip">https://jksharmila-in.github.io/trail/</span>
          </p>
        </section>
      </div>
    </div>
  );
}
