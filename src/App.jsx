import "./App.css";
function App() {
  return (
    <div className="page">
      <nav className="navbar">
        <h2>My Corner</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#exploring">Exploring</a>
           <a href="#interests">Interests</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <p className="small-text">WELCOME TO MY SPACE</p>

        <h1>Hi, I'm Ridham 👋</h1>

        <p>
          I'm currently learning, experimenting, and figuring out how to build
          cool things with code.
        </p>

        <a className="button" href="#about">
          Explore More
        </a>
      </section>

      <section className="section" id="about">
        <h2>About Me</h2>

        <p>
          I'm a student that enjoys experimenting with technology and learning
          via experience. I am just getting started with programming and web
          development, and I enjoy turning what I learn into small projects.
        </p>
      </section>

      <section className="section" id="exploring">
        <h2>Currently Exploring</h2>

        <ul>
          <li>💻 Web Development</li>
          <li>🤖 Artificial Intelligence</li>
          <li>🐍 Python</li>
          <li>⚛️ React.js</li>
          <li>🚀 New Technologies</li>
        </ul>
      </section>
            <section className="section" id="interests">
        <h2>My Interests</h2>

        <ul>
          <li>📚 Reading — I have a personal collection of 350+ books.</li>
          <li>🏃 Running</li>
          <li>🏀 Basketball</li>
          <li>♟️ Chess</li>
        </ul>
      </section>

      <section className="section projects" id="projects">
        <h2>My Projects</h2>

        <div className="cards">
          <div className="card">
            <h3>Python Practice</h3>
            <p>
              Small programs I've created while learning Python and getting
              comfortable with programming.
            </p>
          </div>

          <div className="card">
            <h3>My First React Website</h3>
            <p>
              This website! My first attempt at building a one-page website
              using React.js.
            </p>
          </div>

          <div className="card">
            <h3>Future Project</h3>
            <p>
              A space for my next project as I continue learning and
              experimenting.
            </p>
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <h2>Let's Connect</h2>

        <p>
          Thanks for stopping by! I'm always happy to learn, explore new ideas,
          and connect with people who share an interest in technology.
        </p>

        <div className="social-links">
  <a
    href="https://www.linkedin.com/in/ridham-gupta-561953361/"
    target="_blank"
    rel="noreferrer"
  >
    https://www.linkedin.com/in/ridham-gupta-561953361/
  </a>

  <a
    href="https://www.instagram.com/_ridham.0_0/?hl=en"
    target="_blank"
    rel="noreferrer"
  >
    https://www.instagram.com/_ridham.0_0/
  </a>
</div>
      </section>

      <footer>
        <p>© 2026 Ridham. Built with React.js.</p>
      </footer>
    </div>
  )
}

export default App