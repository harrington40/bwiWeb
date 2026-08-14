import { steps } from '../data/siteData';
import './HowItWorksSection.css';

function HowItWorksSection() {
  return (
    <section className="section section-alt" id="how-it-works" aria-labelledby="how-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="how-heading">How It Works</h2>
          <div className="section-divider" aria-hidden="true" />
          <p>Getting started with Marvel's Hands Care is simple and stress-free.</p>
        </div>

        <div className="steps">
          {steps.map((item) => (
            <div key={item.step} className="step-card">
              <div className="step-card__number" aria-hidden="true">
                {item.step}
              </div>
              <h3 className="step-card__title">{item.title}</h3>
              <p className="step-card__desc">{item.desc}</p>
              {item.step < 3 && (
                <div className="step-card__connector" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorksSection;
