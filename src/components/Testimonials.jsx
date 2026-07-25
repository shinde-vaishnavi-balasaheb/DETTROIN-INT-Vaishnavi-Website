// Testimonials section - displays parent and alumni feedback
import { testimonials } from "../data/content";

function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="section-container">
        <h2 className="section-heading">What People Say</h2>
        <p className="section-subheading">
          Voices from our school community
        </p>

        <div className="testimonials__grid">
          {testimonials.map((item, index) => (
            <div key={index} className="testimonials__card">
              <span className="testimonials__quote-mark">&ldquo;</span>
              <p className="testimonials__quote">{item.quote}</p>
              <div className="testimonials__author">
                <span className="testimonials__name">{item.name}</span>
                <span className="testimonials__role">{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;