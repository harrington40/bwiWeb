import { whyChooseUs } from '../data/siteData';
import './WhyChooseUsSection.css';

function WhyChooseUsSection() {
  return (
    <section className="section" id="why-choose-us" aria-labelledby="why-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="why-heading">Why Choose Us</h2>
          <div className="section-divider" aria-hidden="true" />
          <p>We're committed to providing the highest standard of private home care with compassion, integrity, and respect.</p>
        </div>

        <div className="why__grid">
          {whyChooseUs.map((item) => (
            <div key={item.title} className="why-card">
              <span className="why-card__icon" aria-hidden="true">{item.icon}</span>
              <h3 className="why-card__title">{item.title}</h3>
              <p className="why-card__desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUsSection;
