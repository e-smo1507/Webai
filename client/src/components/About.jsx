
import './About.css';

function About() {

  return (

    <section className="about-section" id="about">

      <div className="about-container">

        <div className="about-label">
          <span></span>
          ABOUT OUR COMPANY
        </div>

        <div className="about-main">

          <div className="about-content">

            <h2>
              We Build Technology
              <span className="about-gradient">
                {" "}That Moves Businesses Forward.
              </span>
            </h2>

            <p className="about-description">
              At Web AI Tech Solutions, we combine creativity,
              technology and strategy to help businesses build
              a stronger digital future.
            </p>

            <p className="about-description">
              From modern websites and custom software to
              mobile applications and digital solutions,
              we turn complex business challenges into
              simple, scalable experiences.
            </p>

            <a href="#services" className="about-btn">
              Discover What We Do
              <span>↗</span>
            </a>

            <div className="about-highlights">

              <div className="highlight-item">
                <span className="highlight-icon">✦</span>
                <div>
                  <h4>Innovation First</h4>
                  <p>Creative digital thinking</p>
                </div>
              </div>

              <div className="highlight-item">
                <span className="highlight-icon">◈</span>
                <div>
                  <h4>Business Focused</h4>
                  <p>Solutions that create value</p>
                </div>
              </div>

            </div>

          </div>

          <div className="about-visual">

            <div className="about-visual-glow"></div>


            <div className="about-main-card">

              <div className="about-card-top">
                <span className="card-status"></span>
                <span>OUR DIGITAL ECOSYSTEM</span>
              </div>

              <div className="about-symbol">
                W
              </div>

              <h3>Ideas Into Innovation</h3>

              <p>
                Building smarter digital experiences
                for a connected world.
              </p>

              <div className="tech-nodes">

                <div className="tech-node">
                  <span>01</span>
                  <p>Design</p>
                </div>

                <div className="node-line"></div>

                <div className="tech-node active-node">
                  <span>02</span>
                  <p>Develop</p>
                </div>

                <div className="node-line"></div>

                <div className="tech-node">
                  <span>03</span>
                  <p>Deliver</p>
                </div>

              </div>

            </div>

            <div className="about-floating-badge">
              <span>✦</span>
              <div>
                <h4>Future Ready</h4>
                <p>Built for growth</p>
              </div>
            </div>


            <div className="about-decoration decoration-one"></div>
            <div className="about-decoration decoration-two"></div>

          </div>

        </div>

        <div className="about-stats">

          <div className="stat-item">
            <h3>2<span>+</span></h3>
            <p>Years of Experience</p>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-item">
            <h3>100<span>+</span></h3>
            <p>Client Reviews</p>
          </div>

          <div className="stat-divider"></div>

          <div className="stat-item">
            <h3>24<span>/7</span></h3>
            <p>Support Availability</p>
          </div>

        </div>

        <div className="about-approach">

          <div className="approach-heading">
            <span>HOW WE WORK</span>
            <h3>From Vision to Reality</h3>
          </div>


          <div className="approach-grid">

            <div className="approach-card">

              <span className="approach-number">01</span>

              <div className="approach-icon">✧</div>

              <h4>Understand</h4>

              <p>
                We understand your business goals,
                challenges and unique requirements.
              </p>

            </div>


            <div className="approach-card">

              <span className="approach-number">02</span>

              <div className="approach-icon">◈</div>

              <h4>Innovate</h4>

              <p>
                We plan creative strategies and design
                solutions around your vision.
              </p>

            </div>


            <div className="approach-card">

              <span className="approach-number">03</span>

              <div className="approach-icon">↗</div>

              <h4>Deliver</h4>

              <p>
                We build, test and deliver reliable
                digital experiences.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default About;
