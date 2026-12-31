import "./Home.css";

function Home({ onGetStarted, onLogin }) {
  return (
    <div className="home-page">

      {/* NAVBAR */}
      <nav className="home-navbar">
        <div className="home-logo">
          <span>🚀</span> SkillBridge
        </div>

        <div className="home-nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="nav-login-btn" onClick={onLogin}>
          Login
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <div className="hero-badge">
            🚀 Build Skills. Bridge Your Career.
          </div>

          <h1>
            Bridge Your Skills
            <br />
            <span>To Your Dream Career</span>
          </h1>

          <p>
            SkillBridge helps you choose the right career, identify your
            skill gaps, and follow a personalized roadmap to reach your
            career goals.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn" onClick={onGetStarted}>
              Get Started →
            </button>

            <a href="#how-it-works" className="secondary-btn">
              ▶ How It Works
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>4+</strong>
              <span>Career Paths</span>
            </div>

            <div>
              <strong>20+</strong>
              <span>Skills</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Personalized</span>
            </div>
          </div>
        </div>

        {/* HERO VISUAL */}
        <div className="hero-visual">
          <div className="dashboard-preview">
            <div className="preview-header">
              <div className="preview-logo">🚀 SkillBridge</div>
              <div className="preview-circle">👤</div>
            </div>

            <div className="preview-title">
              <small>Your Career Dashboard</small>
              <h3>Data Analytics</h3>
            </div>

            <div className="progress-box">
              <div className="progress-info">
                <span>Career Progress</span>
                <strong>70%</strong>
              </div>

              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
            </div>

            <div className="preview-cards">
              <div className="mini-card">
                <span>📊</span>
                <strong>Power BI</strong>
                <small>Completed</small>
              </div>

              <div className="mini-card">
                <span>💻</span>
                <strong>SQL</strong>
                <small>In Progress</small>
              </div>

              <div className="mini-card">
                <span>🐍</span>
                <strong>Python</strong>
                <small>Start Learning</small>
              </div>

              <div className="mini-card">
                <span>📈</span>
                <strong>Excel</strong>
                <small>Completed</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <span>WHY SKILLBRIDGE?</span>
          <h2>Everything You Need To Build Your Career</h2>
          <p>
            Discover what skills you need and create a clear path toward
            your dream job.
          </p>
        </div>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Choose Your Career</h3>
            <p>
              Select a career path that matches your interests and goals.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🛠️</div>
            <h3>Analyze Your Skills</h3>
            <p>
              Select your current skills and understand what you need to
              learn next.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Find Skill Gaps</h3>
            <p>
              Identify the important skills you are missing for your
              selected career.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🗺️</div>
            <h3>Follow Your Roadmap</h3>
            <p>
              Follow a structured learning roadmap and move closer to
              your career goal.
            </p>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-section" id="how-it-works">
        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Your Career Journey In 4 Simple Steps</h2>
          <p>
            SkillBridge makes your career planning simple and organized.
          </p>
        </div>

        <div className="steps-container">

          <div className="step">
            <div className="step-number">01</div>
            <div>
              <h3>Choose Career</h3>
              <p>Select the career you want to build.</p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">02</div>
            <div>
              <h3>Select Skills</h3>
              <p>Add the skills you already know.</p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">03</div>
            <div>
              <h3>Find Skill Gap</h3>
              <p>Understand which skills you need to improve.</p>
            </div>
          </div>

          <div className="step">
            <div className="step-number">04</div>
            <div>
              <h3>Follow Roadmap</h3>
              <p>Learn and track your career journey.</p>
            </div>
          </div>

        </div>
      </section>

      {/* CAREER PATHS */}
      <section className="career-section" id="about">
        <div className="section-heading">
          <span>CAREER PATHS</span>
          <h2>Explore Your Career Opportunities</h2>
          <p>
            Start building skills for the career you want.
          </p>
        </div>

        <div className="career-grid">

          <div className="career-card">
            <span>📊</span>
            <h3>Data Analytics</h3>
            <p>Excel • SQL • Power BI • Python</p>
          </div>

          <div className="career-card">
            <span>💻</span>
            <h3>Software Developer</h3>
            <p>HTML • JavaScript • React • Git</p>
          </div>

          <div className="career-card">
            <span>☁️</span>
            <h3>Cloud Engineering</h3>
            <p>Linux • Networking • AWS • Docker</p>
          </div>

          <div className="career-card">
            <span>🧪</span>
            <h3>QA / Testing</h3>
            <p>Testing • SQL • API • Automation</p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="contact">
        <div>
          <span>READY TO START?</span>
          <h2>Build Your Skills. Shape Your Future.</h2>
          <p>
            Start your personalized career journey with SkillBridge today.
          </p>
        </div>

        <button className="cta-btn" onClick={onGetStarted}>
          Start Your Journey →
        </button>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="footer-logo">
          🚀 SkillBridge
        </div>

        <p>
          Bridge Your Skills to Your Dream Career 🚀
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </div>

        <div className="footer-bottom">
          © 2026 SkillBridge. All rights reserved.
        </div>
      </footer>

    </div>
  );
}

export default Home;