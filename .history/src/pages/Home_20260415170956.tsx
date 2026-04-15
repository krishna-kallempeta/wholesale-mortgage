import { siteConfig } from '../data/mockData';
import '../styles/pages/home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">{siteConfig.hero.title}</h1>
          <p className="hero-subtitle">{siteConfig.hero.subtitle}</p>
          <p className="hero-description">{siteConfig.hero.description}</p>
          <button className="hero-btn">EXPLORE OUR WORK</button>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="features-section">
        <div className="section-header">
          <h2>WHY CHOOSE RAM</h2>
          <p className="section-subtitle">Building Excellence in Every Project</p>
        </div>
        <div className="features-grid">
          {siteConfig.keyFeatures.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-header">
          <h2>OUR SERVICES</h2>
          <p className="section-subtitle">Comprehensive Construction Solutions</p>
        </div>
        <div className="services-grid">
          {siteConfig.services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.image}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="featured-section">
        <div className="section-header">
          <h2>FEATURED PROJECTS</h2>
          <p className="section-subtitle">Showcasing Our Latest Work</p>
        </div>
        <div className="featured-grid">
          {siteConfig.portfolioItems.slice(0, 3).map((item) => (
            <div key={item.id} className="featured-card">
              <div className="featured-image">{item.image}</div>
              <div className="featured-content">
                <span className="project-type">{item.type}</span>
                <h3>{item.title}</h3>
                <p className="project-location">📍 {item.location}</p>
                <p className="project-description">{item.description}</p>
                <p className="project-year">{item.year}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="section-header">
          <h2>WHAT CLIENTS SAY</h2>
          <p className="section-subtitle">Success Stories & Client Feedback</p>
        </div>
        <div className="testimonials-grid">
          {siteConfig.testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="stars">{'⭐'.repeat(testimonial.rating)}</div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <h4 className="testimonial-name">{testimonial.name}</h4>
              <p className="testimonial-role">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <h2>READY TO BUILD YOUR DREAM PROJECT?</h2>
        <p>Get in touch with our team today for a free consultation</p>
        <button className="cta-btn">CONTACT US NOW</button>
      </section>
    </div>
  );
}
