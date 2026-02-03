import React, { useState } from 'react'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and MongoDB'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A productivity app with real-time collaboration features'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Interactive weather application with multiple API integrations'
    }
  ]

  const skills = [
    'React', 'JavaScript', 'HTML/CSS', 'Node.js',
    'MongoDB', 'Git',
  ]

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container container">
          <a href="#home" className="logo">Prakash Patel</a>
          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className="fas fa-bars"></i>
          </button>
          <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Prakash Patel</h1>
              <h2>Full Stack Developer</h2>
              <p>Passionate about creating elegant solutions to complex problems. Specializing in modern web technologies and delivering exceptional user experiences.</p>
              <a href="#contact" className="btn">Get In Touch</a>

              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div>
                    <h4>Phone</h4>
                    <p>7091310125</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">
                    <i className="fas fa-envelope"></i>
                  </div>
                  <div>
                    <h4>Email</h4>
                    <p>prakashpatelssm@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-image">
              <div className="profile-placeholder">
                PP
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <p className="about-text">
              I am a passionate Full Stack Developer with expertise in creating dynamic and responsive web applications.
              With a strong foundation in both front-end and back-end technologies, I enjoy turning complex problems
              into simple, beautiful, and intuitive designs.
            </p>
            <p className="about-text">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects,
              or sharing knowledge with the developer community. I believe in continuous learning and always strive
              to stay updated with the latest industry trends.
            </p>

            <h3 style={{ margin: '40px 0 20px', fontSize: '1.5rem' }}>Skills & Technologies</h3>
            <div className="skills">
              {skills.map((skill, index) => (
                <span key={index} className="skill">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <div className="container">
          <h2 className="section-title">My Projects</h2>
          <div className="projects-grid">
            {projects.map(project => (
              <div key={project.id} className="project-card">
                <div className="project-image">
                  <i className="fas fa-code"></i>
                </div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <a href="#contact" className="btn">View Details</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-container">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Your message here..."
                />
              </div>

              <button type="submit" className="btn">
                Send Message <i className="fas fa-paper-plane"></i>
              </button>
            </form>

            <div className="contact-details">
              <div className="contact-detail">
                <i className="fas fa-phone"></i>
                <h3>Phone</h3>
                <p>7091310125</p>
              </div>

              <div className="contact-detail">
                <i className="fas fa-envelope"></i>
                <h3>Email</h3>
                <p>prakashpatelssm@gmail.com</p>
              </div>

              <div className="contact-detail">
                <i className="fas fa-map-marker-alt"></i>
                <h3>Location</h3>
                <p>India</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <h3>Prakash Patel</h3>
            <p>Full Stack Developer</p>

            <div className="social-links">
              <a href="#linkedin" className="social-link">
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a href="#github" className="social-link">
                <i className="fab fa-github"></i>
              </a>
              <a href="#twitter" className="social-link">
                <i className="fab fa-twitter"></i>
              </a>
            </div>

            <div className="copyright">
              <p>&copy; {new Date().getFullYear()} Prakash Patel. All rights reserved.</p>
              <p style={{ marginTop: '10px' }}>
                Phone: 7091310125 | Email: prakashpatelssm@gmail.com
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App


