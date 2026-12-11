import { Link } from 'react-router-dom';

export default function About() {
  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1>About RouteOpt</h1>
          <p>Algorithmic route optimization — no map API required</p>
        </div>
      </div>

      <div className="container about-content" style={{ paddingBottom: '4rem' }}>
        <p>
          <strong>RouteOpt</strong> is a pure front-end Vehicle Route & Fuel Cost Optimizer.
          You enter delivery or pickup stops with coordinates; the browser computes a distance
          matrix using the <strong>Haversine formula</strong> and builds an efficient visiting
          order with the <strong>Nearest-Neighbor</strong> heuristic, optionally improved by
          <strong>2-opt</strong>.
        </p>

        <h2>Why no map API?</h2>
        <p>
          The core challenge is algorithmic: implement real route-optimization logic yourself
          instead of calling a commercial routing service. This keeps the project educational,
          offline-friendly, and free of API keys.
        </p>

        <h2>What you can do</h2>
        <ul>
          <li>Add stops (name + latitude / longitude)</li>
          <li>Set vehicle mileage and fuel price</li>
          <li>Run optimization and see ordered route + total km + estimated fuel cost</li>
          <li>Save named stop sets in Local Storage</li>
          <li>View history and total money spent on the Dashboard</li>
          <li>Sign up / log in (accounts stored locally in the browser)</li>
        </ul>

        <h2>Tech stack</h2>
        <ul>
          <li>React + React Router</li>
          <li>Vite build tool</li>
          <li>CSS3 (dark theme matching the original design)</li>
          <li>Haversine formula & Nearest-Neighbor heuristic in JavaScript</li>
          <li>Local Storage for users, stops, sets, and route history</li>
        </ul>

        <h2>Disclaimer</h2>
        <p>
          Distances are straight-line (great-circle) approximations. Real road distances and
          traffic are not considered. Fuel cost is an estimate based on the numbers you provide.
        </p>

        <p style={{ marginTop: '2rem' }}>
          <Link to="/optimizer" className="btn btn-primary">
            Go to Optimizer →
          </Link>
        </p>
      </div>
    </>
  );
}
