// Academics section - displays school's academic programs and offerings
import { academicsContent } from "../data/content";

function Academics() {
  return (
    <section id="academics" className="academics">
      <div className="section-container">
        <h2 className="section-heading">{academicsContent.heading}</h2>

        <div className="academics__grid">
          {academicsContent.programs.map((program, index) => (
            <div key={index} className="academics__card">
              <div className="academics__icon">
                <span className={`icon icon--${program.icon}`}></span>
              </div>
              <h3 className="academics__card-title">{program.title}</h3>
              <p className="academics__card-desc">{program.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Academics;