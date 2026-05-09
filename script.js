/* Pink and White Portfolio Theme */
:root {
  --primary-color: #ec4899;
  --primary-dark: #be185d;
  --secondary-color: #f9a8d4;
  --text-color: #2d1b2e;
  --text-light: #74516d;
  --bg-color: #ffffff;
  --bg-light: #fff1f7;
  --card-bg: #ffffff;
  --gradient: linear-gradient(135deg, #ec4899 0%, #f9a8d4 100%);
  --shadow: 0 12px 30px rgba(236, 72, 153, 0.16);
  --transition: all 0.3s ease;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html { scroll-behavior: smooth; }

body {
  font-family: 'Poppins', sans-serif;
  line-height: 1.6;
  color: var(--text-color);
  background: var(--bg-color);
}

a { color: inherit; }

.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(14px);
  box-shadow: 0 2px 18px rgba(236, 72, 153, 0.10);
  z-index: 1000;
  padding: 1rem 0;
}

.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--primary-color);
  text-decoration: none;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav-links a {
  font-weight: 500;
  text-decoration: none;
  color: var(--text-color);
  transition: var(--transition);
}

.nav-links a:hover { color: var(--primary-color); }

.menu-toggle {
  display: none;
  border: none;
  background: transparent;
  color: var(--primary-color);
  font-size: 1.4rem;
  cursor: pointer;
}

.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 120px 10% 80px;
  background:
    radial-gradient(circle at top left, rgba(249, 168, 212, 0.5), transparent 30%),
    radial-gradient(circle at bottom right, rgba(236, 72, 153, 0.15), transparent 30%),
    var(--bg-light);
}

.hero-content {
  max-width: 850px;
}

.eyebrow {
  display: inline-block;
  color: var(--primary-color);
  font-weight: 700;
  margin-bottom: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  font-size: 0.85rem;
}

.hero-content h1 {
  font-size: clamp(2.4rem, 6vw, 4.6rem);
  line-height: 1.1;
  font-weight: 700;
  margin-bottom: 1rem;
}

.highlight {
  background: var(--gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.tagline {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--primary-dark);
  margin-bottom: 1rem;
}

.intro {
  color: var(--text-light);
  max-width: 700px;
  margin-bottom: 2rem;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 0.9rem 2rem;
  border-radius: 999px;
  font-weight: 700;
  transition: var(--transition);
  text-decoration: none;
  display: inline-block;
}

.btn-primary {
  background: var(--gradient);
  color: white;
  box-shadow: var(--shadow);
}

.btn-primary:hover { transform: translateY(-3px); }

.btn-secondary {
  border: 2px solid var(--primary-color);
  color: var(--primary-color);
  background: white;
}

.btn-secondary:hover {
  background: var(--primary-color);
  color: white;
}

section { padding: 100px 10%; }

.section-title {
  font-size: clamp(2rem, 4vw, 2.8rem);
  text-align: center;
  margin-bottom: 3rem;
  color: var(--text-color);
}

.section-title::after {
  content: "";
  display: block;
  width: 80px;
  height: 4px;
  background: var(--gradient);
  margin: 0.8rem auto 0;
  border-radius: 999px;
}

.about-content {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 2rem;
  align-items: start;
}

.about-text {
  background: var(--card-bg);
  box-shadow: var(--shadow);
  border-radius: 24px;
  padding: 2rem;
}

.about-text p + p { margin-top: 1rem; }

.about-info {
  display: grid;
  gap: 1rem;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: var(--bg-light);
  padding: 1rem;
  border-radius: 18px;
  font-weight: 600;
}

.info-item i {
  color: var(--primary-color);
  font-size: 1.2rem;
}

.skills { background: var(--bg-light); }

.skills-container {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2rem;
}

.skill-category {
  background: white;
  padding: 2rem;
  border-radius: 24px;
  box-shadow: var(--shadow);
}

.skill-category h3 {
  margin-bottom: 1.2rem;
  color: var(--primary-dark);
}

.skill-category h3 i {
  margin-right: 0.5rem;
  color: var(--primary-color);
}

.skill-tag {
  background: var(--bg-light);
  padding: 0.55rem 1rem;
  border-radius: 999px;
  display: inline-block;
  margin: 0.3rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--primary-dark);
}

.projects-grid {
  max-width: 950px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 2rem;
}

.project-card {
  background: white;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: var(--transition);
}

.project-card:hover { transform: translateY(-8px); }

.project-image {
  height: 190px;
  display: grid;
  place-items: center;
}

.gradient-card {
  background: var(--gradient);
  color: white;
  font-size: 3.5rem;
}

.project-info { padding: 1.6rem; }

.project-info h3 { margin-bottom: 0.8rem; }

.project-info p { color: var(--text-light); }

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1rem 0;
}

.project-tech span {
  background: var(--bg-light);
  color: var(--primary-dark);
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
}

.project-links {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.project-links a {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 700;
}

.contact { background: var(--bg-light); }

.contact-content {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  background: white;
  border-radius: 26px;
  padding: 2.5rem;
  box-shadow: var(--shadow);
}

.contact-content p {
  color: var(--text-light);
  margin-bottom: 2rem;
}

.contact-methods {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  text-decoration: none;
  background: var(--bg-light);
  color: var(--primary-dark);
  padding: 0.9rem 1.2rem;
  border-radius: 999px;
  font-weight: 700;
  transition: var(--transition);
}

.contact-item:hover {
  transform: translateY(-3px);
  background: var(--primary-color);
  color: white;
}

.footer {
  padding: 2rem 10%;
  background: #2d1b2e;
  color: white;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  align-items: center;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-links a {
  color: white;
  font-size: 1.25rem;
  transition: var(--transition);
}

.social-links a:hover { color: var(--secondary-color); }

@media (max-width: 900px) {
  .hero { text-align: center; }
  .hero-buttons { justify-content: center; }
  .about-content { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .menu-toggle { display: block; }

  .nav-links {
    position: absolute;
    top: 100%;
    left: 1rem;
    right: 1rem;
    background: white;
    border-radius: 18px;
    padding: 1rem;
    box-shadow: var(--shadow);
    flex-direction: column;
    gap: 1rem;
    display: none;
  }

  .nav-links.active { display: flex; }

  section { padding: 80px 6%; }

  .hero { padding: 120px 6% 70px; }

  .footer {
    flex-direction: column;
    text-align: center;
  }
}
