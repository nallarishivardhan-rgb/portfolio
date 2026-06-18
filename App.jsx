import profile from "./assets/profile.jpeg";
import { TypeAnimation } from "react-type-animation";

export default function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav>
        <h2>N. Rishivardhan Reddy</h2>
      </nav>

      {/* HERO SECTION */}
      <div className="buttons">
  <a href="https://github.com/" target="_blank">GitHub</a>
  <a href="https://linkedin.com/" target="_blank">LinkedIn</a>
  <a href="/resume.pdf" download>Download Resume</a>
</div>
      <section className="hero">

        <div className="left">
          <h1>Hello, I'm</h1>

          <h2>N. Rishivardhan Reddy</h2>

          {/* typing animation */}
          <TypeAnimation
            sequence={[
              "Front-End Developer",
              2000,
              "React Developer",
              2000,
              "UI Designer",
              2000,
            ]}
            speed={50}
            repeat={Infinity}
            className="typing"
          />

          <p>I am a passionate Front-End Developer currently learning React and modern web technologies.
    I enjoy building responsive and user-friendly web applications using HTML, CSS, JavaScript, and React.</p>
        </div>

        <div className="right">
          <img src={profile} alt="profile" />
        </div>

      </section>

      {/* SKILLS SECTION */}
      <section className="skills">
        <h2>Skills</h2>

        <p>HTML</p>
        <div className="bar"><span style={{ width: "90%" }}></span></div>

        <p>CSS</p>
        <div className="bar"><span style={{ width: "85%" }}></span></div>

        <p>JavaScript</p>
        <div className="bar"><span style={{ width: "80%" }}></span></div>

        <p>React</p>
        <div className="bar"><span style={{ width: "75%" }}></span></div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects">
  <h2>Projects</h2>

  <div className="card">
    <h3>Portfolio Website</h3>
    <p>Personal portfolio built using React.</p>
    <a href="https://github.com/YOUR_USERNAME/portfolio" target="_blank">
      View on GitHub
    </a>
  </div>

  <div className="card">
    <h3>Weather App</h3>
    <p>Weather app using OpenWeather API.</p>
    <a href="https://github.com/YOUR_USERNAME/weather-app" target="_blank">
      View on GitHub
    </a>
  </div>

  <div className="card">
    <h3>To-Do App</h3>
    <p>Task management application using React.</p>
    <a href="https://github.com/YOUR_USERNAME/todo-app" target="_blank">
      View on GitHub
    </a>
  </div>
</section>

      {/* CONTACT SECTION */}
      <section className="contact">
        <h2>Contact</h2>
        <p>Email: yourmail@gmail.com</p>
        <p>Phone: +91 XXXXX XXXXX</p>
      </section>

    </div>
  );
}