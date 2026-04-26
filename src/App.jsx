import Header from "./components/Header";
import Footer from "./components/Footer";
import hero from "./assets/nitin.jpg";
import "./App.css";

function App() {
  return (
    <>
      <Header />

      {/* HERO / ABOUT */}
      <section className="hero" id="home">
        <div className="profile-card">
          <img src={hero} alt="Nitin" className="profile-img" />

          <h1>Nitin</h1>
          <h2>Aspiring Full Stack Developer | B.Tech CSE Student</h2>

          <p>
            Enthusiastic developer passionate about building practical solutions
            through programming, web technologies and problem solving.
            Interested in full stack development, software engineering,
            and creating impactful projects.
          </p>
        </div>
      </section>


      {/* EXPERIENCE */}
      <section className="experience" id="about">
        <h1>Skills & Projects</h1>

        <div className="cards">

          {/* Soft Skills */}
          <div className="box">
            <h2>🗣 Soft Skills</h2>
            <ul>
              <li>Leadership</li>
              <li>Communication</li>
              <li>Team Player</li>
              <li>Problem Solving</li>
              <li>Adaptability</li>
              <li>Time Management</li>
            </ul>
          </div>


          {/* Core Concepts */}
          <div className="box">
            <h2>📘 Core Concepts</h2>
            <ul>
              <li>OOP Concepts</li>
              <li>Data Structures</li>
              <li>DBMS</li>
              <li>Operating Systems</li>
              <li>HTML</li>
              <li>CSS</li>
              <li>Java</li>
              <li>React</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>


          {/* Projects */}
          <div className="box">
            <h2>💻 Projects</h2>
            <ul>
              <li>University Sports Management System</li>
              <li>Grocery Delivery App</li>
              <li>Live Poll App</li>
              <li>Personal Portfolio Website</li>
              <li>Chatbox</li>
            </ul>
          </div>

        </div>
      </section>


      {/* CONTACT */}
      <section className="contact" id="contact">
        <h1>Contact Me</h1>

        <p>
          Email:
          <br />
          nitin9996846161@gmail.com
        </p>

        <br />

        <p>
          LinkedIn:
          <br />
          <a
            href="https://www.linkedin.com/in/nitin-yadav-32aa23341/?skipRedirect=true"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/nitin-yadav
          </a>
        </p>

        <br />

        <p>
          GitHub:
          <br />
          <a
            href="https://github.com/AlphaStark08"
            target="_blank"
            rel="noreferrer"
          >
            github.com/AlphaStark08
          </a>
        </p>
      </section>

      <Footer />
    </>
  );
}

export default App;