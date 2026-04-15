import { useState } from 'react';
import { siteConfig } from '../data/mockData';
import '../styles/pages/portfolio.css';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const types = ['All', 'Residential', 'Commercial', 'Renovation'];
  const filteredProjects = filter === 'All' 
    ? siteConfig.portfolioItems 
    : siteConfig.portfolioItems.filter(item => item.type === filter);

  return (
    <div className="portfolio">
      {/* Page Header */}
      <section className="page-header portfolio-header">
        <h1>OUR PORTFOLIO</h1>
        <p>Showcasing Our Finest Work and Completed Projects</p>
      </section>

      {/* Filter */}
      <section className="portfolio-filter">
        <div className="filter-buttons">
          {types.map((type) => (
            <button
              key={type}
              className={`filter-btn ${filter === type ? 'active' : ''}`}
              onClick={() => setFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="portfolio-grid-section">
        <div className="portfolio-grid">
          {filteredProjects.map((item) => (
            <div key={item.id} className="portfolio-card">
              <div className="portfolio-image">{item.image}</div>
              <div className="portfolio-overlay">
                <div className="portfolio-info">
                  <span className="project-type">{item.type}</span>
                  <h3>{item.title}</h3>
                  <p className="project-location">📍 {item.location}</p>
                  <p className="project-year">Year: {item.year}</p>
                  <button className="view-btn">VIEW PROJECT</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Project Stats */}
      <section className="portfolio-stats">
        <div className="stat-item">
          <h3>{siteConfig.portfolioItems.length}+</h3>
          <p>Projects Completed</p>
        </div>
        <div className="stat-item">
          <h3>{siteConfig.portfolioItems.filter(p => p.type === 'Residential').length}</h3>
          <p>Residential Projects</p>
        </div>
        <div className="stat-item">
          <h3>{siteConfig.portfolioItems.filter(p => p.type === 'Commercial').length}</h3>
          <p>Commercial Projects</p>
        </div>
        <div className="stat-item">
          <h3>20+</h3>
          <p>Years Building Excellence</p>
        </div>
      </section>

      {/* Project Categories */}
      <section className="project-categories">
        <h2>PROJECT CATEGORIES</h2>
        <div className="categories-container">
          <div className="category-box">
            <h4>🏠 Residential Projects</h4>
            <p>Custom homes, renovations, and residential complexes tailored to your needs</p>
          </div>
          <div className="category-box">
            <h4>🏢 Commercial Projects</h4>
            <p>Office buildings, retail centers, and commercial facilities for businesses</p>
          </div>
          <div className="category-box">
            <h4>🔨 Renovation Projects</h4>
            <p>Complete renovations and modernization of existing structures</p>
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="recent-projects">
        <h2>RECENT HIGHLIGHTS</h2>
        <div className="highlights-grid">
          {siteConfig.portfolioItems.slice(0, 3).map((item) => (
            <div key={item.id} className="highlight-card">
              <div className="highlight-image">{item.image}</div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
              <p className="highlight-location">📍 {item.location}</p>
              <div className="project-meta">
                <span>{item.type}</span>
                <span>{item.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="portfolio-cta">
        <h2>IMPRESSED BY OUR WORK?</h2>
        <p>Let's discuss your next construction project</p>
        <button className="portfolio-btn">START YOUR PROJECT</button>
      </section>
    </div>
  );
}
