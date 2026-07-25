// About section - school overview, description and key statistics
import { aboutContent } from "../data/content";

function About() {
  return (
    <section id="about" className="about">
      <div className="section-container">
        <h2 className="section-heading">{aboutContent.heading}</h2>
        <p className="about__description">{aboutContent.description}</p>

        <div className="about__stats">
          {aboutContent.stats.map((stat, index) => (
            <div key={index} className="about__stat-card">
              <span className="about__stat-number">{stat.number}</span>
              <span className="about__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;