import { siteConfig } from '../data/mockData';
import '../styles/pages/services.css';

export default function Services() {
  return (
    <div className="services-page">
      {/* Page Header */}
      <section className="page-header services-header">
        <h1>OUR SERVICES</h1>
        <p>Comprehensive Construction Solutions for Every Need</p>
      </section>

      {/* Main Services */}
      <section className="main-services">
        <div className="services-container">
          {siteConfig.services.map((service, index) => (
            <div key={service.id} className="service-detail-card">
              <div className={`service-number ${index % 2 === 0 ? 'odd' : 'even'}`}>
                {service.image}
              </div>
              <div className="service-info">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul className="service-benefits">
                  <li>✓ Professional expertise</li>
                  <li>✓ Quality assurance</li>
                  <li>✓ On-time delivery</li>
                  <li>✓ Competitive pricing</li>
                </ul>
                <button className="service-btn">LEARN MORE</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Service Process */}
      <section className="process-section">
        <h2>OUR SERVICE PROCESS</h2>
        <div className="process-steps">
          <div className="step">
            <div className="step-number">01</div>
            <h4>CONSULTATION</h4>
            <p>Understand your vision and requirements</p>
          </div>
          <div className="step">
            <div className="step-number">02</div>
            <h4>PLANNING</h4>
            <p>Create detailed project plans and timelines</p>
          </div>
          <div className="step">
            <div className="step-number">03</div>
            <h4>EXECUTION</h4>
            <p>Build with precision and quality assurance</p>
          </div>
          <div className="step">
            <div className="step-number">04</div>
            <h4>DELIVERY</h4>
            <p>Complete handover with final inspections</p>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="specializations">
        <h2>OUR SPECIALIZATIONS</h2>
        <div className="specs-grid">
          <div className="spec-item">
            <span className="spec-icon">🏠</span>
            <h4>Residential</h4>
            <p>Custom homes and renovations</p>
          </div>
          <div className="spec-item">
            <span className="spec-icon">🏢</span>
            <h4>Commercial</h4>
            <p>Office and retail spaces</p>
          </div>
          <div className="spec-item">
            <span className="spec-icon">🌱</span>
            <h4>Sustainable</h4>
            <p>Green building practices</p>
          </div>
          <div className="spec-item">
            <span className="spec-icon">🔧</span>
            <h4>Renovation</h4>
            <p>Modern transformations</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <h2>WHY CHOOSE RAM FOR YOUR SERVICES?</h2>
        <div className="benefits-grid">
          <div className="benefit">
            <h4>Expert Team</h4>
            <p>25+ years of combined experience in construction</p>
          </div>
          <div className="benefit">
            <h4>Quality Materials</h4>
            <p>We use only premium materials for durability</p>
          </div>
          <div className="benefit">
            <h4>Timeline Guarantee</h4>
            <p>We deliver projects on schedule, every time</p>
          </div>
          <div className="benefit">
            <h4>Transparent Pricing</h4>
            <p>No hidden costs, detailed quotes provided</p>
          </div>
          <div className="benefit">
            <h4>Safety First</h4>
            <p>Strict safety protocols on all projects</p>
          </div>
          <div className="benefit">
            <h4>Customer Support</h4>
            <p>Dedicated support throughout your project</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <h2>READY TO GET STARTED?</h2>
        <p>Contact us today for a free consultation and project quote</p>
        <button className="cta-button">REQUEST A QUOTE</button>
      </section>
    </div>
  );
}
