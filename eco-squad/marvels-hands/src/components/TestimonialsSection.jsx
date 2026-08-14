import { testimonials } from '../data/siteData';
import './TestimonialsSection.css';

function TestimonialsSection() {
  return (
    <section className="section" id="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="testimonials-heading">What Families Are Saying</h2>
          <div className="section-divider" aria-hidden="true" />
          <p>Hear from the families and individuals we've had the privilege to serve.</p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t) => (
            <blockquote key={t.id} className="testimonial-card">
              <div className="testimonial-card__stars" aria-label={`${t.stars} out of 5 stars`}>
                {[...Array(t.stars)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#F4B400" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
              <footer className="testimonial-card__author">
                <strong>{t.name}</strong>
                <span>{t.relation}</span>
              </footer>
              <span className="testimonial-card__placeholder-badge">Placeholder</span>
            </blockquote>
          ))}
        </div>

        <p className="testimonials__note">
          <em>These are placeholder testimonials. Real client reviews will be added upon receiving permission.</em>
        </p>
      </div>
    </section>
  );
}

export default TestimonialsSection;
