
import './Home.css'

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <a href="#" className="logo">
          <span className="logo-icon">✚</span>
          MediShare
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#how">How It Works</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-buttons">
          <a href="/login" className="login-btn">Login</a>
          <a href="/register" className="signup-btn">Register</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tagline">
              ♥ EVERY MEDICINE DESERVES A PURPOSE
            </span>

            <h1>
              Share Medicines.
              <br />
              <span>Save Lives.</span>
            </h1>

            <p>
              Don't let unused medicines go to waste.
              Donate eligible medicines and help people
              who need them through our smart medicine
              donation and redistribution platform.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn"
                onClick={() => document.getElementById('donate').scrollIntoView({ behavior: 'smooth' })}>
                Donate Medicines →
              </button>

              <button className="secondary-btn"
                onClick={() => document.getElementById('find').scrollIntoView({ behavior: 'smooth' })}>
                Find Medicines
              </button>
            </div>

            <div className="trust">
              <span>✓ Safe redistribution</span>
              <span>✓ Community driven</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="medicine-circle">
              <div className="medical-cross">✚</div>
              <div className="medicine-emoji">💊</div>
              <div className="medicine-emoji second">🩺</div>
              <div className="medicine-emoji third">❤️</div>
            </div>

            <div className="floating-card">
              <span>💚</span>
              <div>
                <strong>Donate with care</strong>
                <small>Make a difference today</small>
              </div>
            </div>
          </div>
        </section>

        <section className="stats">
          <div>
            <h2>100%</h2>
            <p>Community Focused</p>
          </div>
          <div>
            <h2>24/7</h2>
            <p>Platform Access</p>
          </div>
          <div>
            <h2>3 Steps</h2>
            <p>Simple Donation Process</p>
          </div>
          <div>
            <h2>1 Goal</h2>
            <p>Save Lives Together</p>
          </div>
        </section>

        <section className="about section" id="about">
          <span className="section-label">ABOUT MEDISHARE</span>
          <h2>Making Healthcare Accessible to Everyone</h2>
          <p>
            MediShare connects people who have eligible unused
            medicines with people who need them. Our goal is
            to reduce medicine waste and improve access to
            healthcare through responsible redistribution.
          </p>
        </section>

        <section className="features section">
          <span className="section-label">OUR SERVICES</span>
          <h2>How Can We Help You?</h2>

          <div className="feature-grid">
            <div className="feature-card" id="donate">
              <div className="feature-icon">💊</div>
              <h3>Donate Medicines</h3>
              <p>
                List eligible, unopened medicines with
                expiry and storage information for review.
              </p>
              <button onClick={() => alert('Medicine donation module coming soon!')}>
                Donate Now →
              </button>
            </div>

            <div className="feature-card" id="find">
              <div className="feature-icon">🔍</div>
              <h3>Find Medicines</h3>
              <p>
                Discover available medicine donations
                and request medicines you need.
              </p>
              <button onClick={() => alert('Medicine search module coming soon!')}>
                Find Now →
              </button>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🏥</div>
              <h3>NGO & Hospitals</h3>
              <p>
                Help healthcare organizations coordinate
                medicine collection and distribution.
              </p>
              <button onClick={() => alert('Organization module coming soon!')}>
                Learn More →
              </button>
            </div>
          </div>
        </section>

        <section className="how section" id="how">
          <span className="section-label">SIMPLE PROCESS</span>
          <h2>How MediShare Works</h2>

          <div className="steps">
            <div>
              <span>01</span>
              <h3>Register</h3>
              <p>Create an account as a donor or receiver.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Connect</h3>
              <p>List medicines or search for available donations.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Redistribute</h3>
              <p>Coordinate safe, verified medicine transfers.</p>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <a href="#" className="logo">
          <span className="logo-icon">✚</span>
          MediShare
        </a>
        <p>Sharing care. Reducing waste. Saving lives.</p>
        <small>© 2026 MediShare. All rights reserved.</small>
      </footer>
    </div>
  )
}

export default Home
