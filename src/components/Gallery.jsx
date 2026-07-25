
// Gallery section - showcases campus photos and school life
import { galleryImages } from "../data/content";

function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="section-container">
        <h2 className="section-heading">Campus Gallery</h2>
        <p className="section-subheading">
          A glimpse into everyday life at our school
        </p>

        <div className="gallery__grid">
          {galleryImages.map((image) => (
            <div key={image.id} className="gallery__item">
              <div className="gallery__placeholder">
                <span>{image.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
