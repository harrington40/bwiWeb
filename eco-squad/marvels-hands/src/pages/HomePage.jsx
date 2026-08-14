import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import HowItWorksSection from '../components/HowItWorksSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ServiceAreaSection from '../components/ServiceAreaSection';
import ContactSection from '../components/ContactSection';
import { siteConfig } from '../data/siteData';

function HomePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.businessName,
    description: siteConfig.description,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    url: `https://${siteConfig.website}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jacksonville',
      addressRegion: 'FL',
      addressCountry: 'US',
    },
    areaServed: {
      '@type': 'City',
      name: 'Jacksonville',
    },
  };

  return (
    <>
      <Helmet>
        <title>{siteConfig.businessName} | {siteConfig.tagline}</title>
        <meta name="description" content={siteConfig.description} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <ServiceAreaSection />
      <ContactSection />
    </>
  );
}

export default HomePage;
