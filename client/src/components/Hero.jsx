
import './Hero.css';

function Hero() {

  return (

    <section className="hero-section" id="home">

      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            <span className="badge-dot"></span>
            YOUR PARTNER IN DIGITAL INNOVATION
          </div>

          <h1>
            Transform Your Ideas Into
            <span className="gradient-text">
              {" "}Powerful Digital Experiences.
            </span>
          </h1>

          <p className="hero-description">
            We design, develop and deliver smart digital
            solutions that help businesses grow faster.
            From modern websites to powerful software,
            we turn your vision into reality.
          </p>

          <div className="hero-buttons">

            <a href="#contact" className="primary-btn">
              Start Your Project
              <span>↗</span>
            </a>

            <a href="#services" className="secondary-btn">
              Explore Services
              <span>→</span>
            </a>

          </div>

          <div className="hero-trust">

            <div className="trust-item">
              <span className="trust-icon">✦</span>
              <div>
                <h4>Creative</h4>
                <p>Thinking</p>
              </div>
            </div>

            <div className="trust-divider"></div>

            <div className="trust-item">
              <span className="trust-icon">◈</span>
              <div>
                <h4>Smart</h4>
                <p>Development</p>
              </div>
            </div>

            <div className="trust-divider"></div>

            <div className="trust-item">
              <span className="trust-icon">↗</span>
              <div>
                <h4>Result Driven</h4>
                <p>Strategy</p>
              </div>
            </div>

          </div>

        </div>


        <div className="hero-visual">

          <div className="visual-glow"></div>

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="visual-circle">

            <div className="circle-inner">

              <div className="core-icon">
                W
              </div>

              <span className="core-label">
                DIGITAL INNOVATION
              </span>

              <div className="core-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

            </div>

          </div>


          <div className="floating-card card-top">

            <div className="floating-icon purple-icon">
              ◈
            </div>

            <div>
              <h4>Web Development</h4>
              <p>Build your digital presence</p>
            </div>

            <span className="card-arrow">↗</span>

          </div>



          <div className="floating-card card-bottom">

            <div className="floating-icon green-icon">
              ✦
            </div>

            <div>
              <h4>Smart Solutions</h4>
              <p>Technology meets creativity</p>
            </div>

            <span className="card-arrow">↗</span>

          </div>



          <div className="decor-dot dot-one"></div>
          <div className="decor-dot dot-two"></div>
          <div className="decor-dot dot-three"></div>

        </div>

      </div>

    </section>

  );

}

export default Hero;
