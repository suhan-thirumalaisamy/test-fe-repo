import './about.css'

export function About() {
  return (
    <div className="about">
      <div className="about-hero">
        <h1>About Sample App</h1>
        <p className="about-subtitle">Building modern web applications with React and TypeScript</p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            We are dedicated to creating intuitive and powerful web applications that help users
            accomplish their goals efficiently. Our focus is on clean design, excellent user experience,
            and reliable performance.
          </p>
        </section>

        <section className="about-section">
          <h2>Technology Stack</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <h3>React 19</h3>
              <p>Modern UI library with hooks and concurrent features</p>
            </div>
            <div className="tech-item">
              <h3>TypeScript</h3>
              <p>Type-safe development for better code quality</p>
            </div>
            <div className="tech-item">
              <h3>Vite</h3>
              <p>Lightning-fast build tool and dev server</p>
            </div>
            <div className="tech-item">
              <h3>React Router</h3>
              <p>Client-side routing for seamless navigation</p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Features</h2>
          <ul className="features-list">
            <li>Responsive design that works on all devices</li>
            <li>Form validation with react-hook-form and Zod</li>
            <li>Modern component-based architecture</li>
            <li>Dark mode support with CSS variables</li>
            <li>Accessible and semantic HTML</li>
            <li>Fast development with hot module replacement</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>Get Started</h2>
          <p>
            Ready to explore? Head over to the <a href="/dashboard">Dashboard</a> to see the application
            in action, or <a href="/auth/login">Login</a> to access your account.
          </p>
        </section>
      </div>
    </div>
  )
}
