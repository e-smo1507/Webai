import React from "react"
import "./MissionVision.css";
function MissionVision(){
  return (
    <section className="mission-section" id="mission">
      <div className="mission-container">
        <div className="mission-heading">
          <span>OUR PURPOSE</span>
          <h2>Driven by Purpose
          <br/>
          <span>Focused on Innovation.</span>
          </h2>
            <p>
              We believe technology shouls solve real problems,create opportunitites and make businesses better.
            </p>
        </div>
        <div className="mission-grid">
          <div className="mission-card">
            <div className="mission-icon">◎</div>
            <span className="mission-number">01 / OUR MISSION</span>
            <h3>Turning Ideas Into Impact</h3>
            <p>
              Our mission is to empore businesses with innovative, reliable and scalable technology solutions that create meaningful results.
            </p>
            <div className="mission-line"></div>
            </div> 
            <div className="mission-card vision-card">
              <div className="mission-icon">✧</div>
              <span className="mission-number">02 / OUR VISION</span>
              <h3>Building a Smarter Future</h3>
              <p>
                Our vision is to become a trusted technology partner, shaping the future through creativity, intelligence and digital transformation.
              </p>
              <div className="mission-line"></div>
            </div>
          </div>
      </div>
    </section>
  )
}
export default MissionVision;