import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <span className="dot"></span> Smart Route Optimization
            </div>
            <h1>
              Plan smarter.
              <br />
              <span className="green">Drive less.</span>
            </h1>
            <p>
              Optimize your delivery and pickup routes using intelligent algorithms.
              Add your stops, calculate distances, and find an efficient visiting order —
              all without relying on map APIs.
            </p>
            <div className="hero-actions">
              <Link to="/optimizer" className="btn btn-primary">
                Start Optimizing →
              </Link>
              <a href="#how" className="btn btn-ghost">
                How it works
              </a>
            </div>
            <div className="hero-tags">
              <span>
                <strong>Haversine</strong> Distance Calculation
              </span>
              <span>
                <strong>Nearest Neighbor</strong> Route Heuristic
              </span>
              <span>
                <strong>2-opt</strong> Route Improvement
              </span>
            </div>
          </div>

          <div className="preview-card">
            <div className="preview-header">
              <span className="label">Optimized Route</span>
              <span className="badge">• Optimized</span>
            </div>
            <div className="preview-title">Delivery Run #001</div>
            <div className="preview-stops">
              <div className="preview-stop">
                <div className="line">
                  <div className="dot filled"></div>
                  <div className="connector"></div>
                </div>
                <div className="info">
                  <strong>Warehouse</strong>
                  <span>Start</span>
                </div>
              </div>
              <div className="preview-stop">
                <div className="line">
                  <div className="dot"></div>
                  <div className="connector"></div>
                </div>
                <div className="info">
                  <strong>Stop A</strong>
                  <span>2.4 km</span>
                </div>
              </div>
              <div className="preview-stop">
                <div className="line">
                  <div className="dot"></div>
                  <div className="connector"></div>
                </div>
                <div className="info">
                  <strong>Stop B</strong>
                  <span>3.1 km</span>
                </div>
              </div>
              <div className="preview-stop">
                <div className="line">
                  <div className="dot"></div>
                  <div className="connector"></div>
                </div>
                <div className="info">
                  <strong>Stop C</strong>
                  <span>1.8 km</span>
                </div>
              </div>
              <div className="preview-stop">
                <div className="line">
                  <div className="dot filled"></div>
                </div>
                <div className="info">
                  <strong>Warehouse</strong>
                  <span>Return</span>
                </div>
              </div>
            </div>
            <div className="preview-stats">
              <div className="stat">
                <div className="value">18.7 km</div>
                <div className="label">Total Distance</div>
              </div>
              <div className="stat">
                <div className="value">1.6 L</div>
                <div className="label">Est. Fuel</div>
              </div>
              <div className="stat">
                <div className="value">3</div>
                <div className="label">Stops</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="how">
        <div className="container">
          <div className="section-label">How it works</div>
          <h2 className="section-title">
            From stops to <span className="green">optimized route</span>.
          </h2>
          <p className="section-desc">
            A simple three-step process powered by algorithms running directly in your browser.
          </p>
          <div className="steps-grid">
            <div className="step-card">
              <span className="num">01</span>
              <div className="icon">📍</div>
              <h3>Add your stops</h3>
              <p>Enter delivery or pickup locations with their coordinates.</p>
            </div>
            <div className="step-card">
              <span className="num">02</span>
              <div className="icon">📐</div>
              <h3>Calculate distances</h3>
              <p>
                Use the Haversine formula to calculate the distance between every pair of stops.
              </p>
            </div>
            <div className="step-card">
              <span className="num">03</span>
              <div className="icon">⚡</div>
              <h3>Optimize the route</h3>
              <p>
                Apply a route optimization heuristic to find a shorter and more efficient
                visiting order.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="features-layout">
            <div className="left">
              <div className="section-label" style={{ textAlign: 'left' }}>
                Built for algorithmic optimization
              </div>
              <h2>
                No map API.
                <br />
                <span className="green">Just algorithms.</span>
              </h2>
              <p>
                RouteOpt calculates and improves routes using mathematical distance calculations
                and optimization heuristics.
              </p>
              <Link to="/optimizer" className="btn btn-primary">
                Try the Optimizer →
              </Link>
            </div>
            <div className="feature-cards">
              <div className="feature-card">
                <div className="icon">◎</div>
                <h3>Haversine Formula</h3>
                <p>
                  Calculate the great-circle distance between two latitude and longitude
                  coordinates.
                </p>
              </div>
              <div className="feature-card">
                <div className="icon">↗</div>
                <h3>Nearest Neighbor</h3>
                <p>
                  Build an initial route by repeatedly selecting the closest unvisited stop.
                </p>
              </div>
              <div className="feature-card">
                <div className="icon">↻</div>
                <h3>2-opt Improvement</h3>
                <p>
                  Improve the initial route by removing unnecessary crossings and reducing
                  total distance.
                </p>
              </div>
              <div className="feature-card">
                <div className="icon">▣</div>
                <h3>Local Storage</h3>
                <p>Save your stop sets locally so you can return to your previous routes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="algo-section">
            <div>
              <div className="section-label" style={{ textAlign: 'left' }}>
                The Algorithm
              </div>
              <h2>Turning a complex problem into an efficient route.</h2>
              <p>
                The Vehicle Routing Problem can become computationally expensive as the number
                of stops increases. Instead of trying every possible route, RouteOpt uses
                heuristics to quickly find a practical solution.
              </p>
              <Link to="/optimizer" className="btn btn-primary">
                Try the Optimizer →
              </Link>
            </div>
            <div className="code-block">
              <span className="cm">// Simplified flow</span>
              <br />
              <span className="kw">route</span> = nearestNeighbor(stops)
              <br />
              <br />
              <span className="kw">while</span> improved:
              <br />
              &nbsp;&nbsp;improved = <span className="kw">false</span>
              <br />
              <br />
              &nbsp;&nbsp;<span className="kw">for</span> each pair of edges:
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;newRoute = twoOptSwap()
              <br />
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="kw">if</span> distance(newRoute)
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt; distance(route):
              <br />
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;route = newRoute
              <br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;improved = <span className="kw">true</span>
              <br />
              <br />
              <span className="kw">return</span> route
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container">
          <div className="section-label">Ready to optimize?</div>
          <h2>
            Your next route can
            <br />
            be <span className="green">smarter.</span>
          </h2>
          <p>Add your stops and let the algorithm find an efficient visiting order.</p>
          <Link to="/optimizer" className="btn btn-primary">
            Start Optimizing →
          </Link>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="logo" style={{ justifyContent: 'center' }}>
            <span className="logo-mark">↻</span> Route<span>Opt</span>
          </div>
          <p>Algorithmic route optimization for smarter transportation.</p>
          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/optimizer">Optimizer</Link>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/about">About</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
