// Hero section - main landing banner with title, subtitle and CTA button
import { heroContent } from "../data/content";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__overlay"></div>
      <div className="hero__content">
        <h1 className="hero__title">{heroContent.title}</h1>
        <p className="hero__subtitle">{heroContent.subtitle}</p>
        <a href={heroContent.ctaHref} className="hero__cta">
          {heroContent.ctaText}
        </a>
      </div>
      <div className="hero__scroll-indicator">
        <span></span>
      </div>
    </section>
  );
}

export default Hero;