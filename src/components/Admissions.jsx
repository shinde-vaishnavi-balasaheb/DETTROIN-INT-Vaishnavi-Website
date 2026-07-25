// Admissions section - displays admission process steps and call-to-action
import { admissionsContent } from "../data/content";

function Admissions() {
  return (
    <section id="admissions" className="admissions">
      <div className="section-container">
        <div className="admissions__content">
          <h2 className="section-heading section-heading--light">
            {admissionsContent.heading}
          </h2>
          <p className="admissions__description">
            {admissionsContent.description}
          </p>

          <div className="admissions__steps">
            {admissionsContent.steps.map((step, index) => (
              <div key={index} className="admissions__step">
                <span className="admissions__step-number">{index + 1}</span>
                <span className="admissions__step-text">{step}</span>
              </div>
            ))}
          </div>

          <a href="#contact" className="admissions__cta">
            Apply Now
          </a>
        </div>
      </div>
    </section>
  );
}

export default Admissions;