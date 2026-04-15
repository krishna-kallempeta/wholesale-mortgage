import { siteConfig } from '../data/mockData';
import '../styles/pages/about.css';

export default function About() {
  return (
    <div className="about">
      {/* Page Header */}
      <section className="page-header about-header">
        <h1>ABOUT RAM BUILDING CONSTRUCTIONS</h1>
        <p>Building Trust, Quality, and Lasting Relationships</p>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision-section">
        <div className="mission-card">
          <h2>OUR MISSION</h2>
          <p>{siteConfig.aboutContent.mission}</p>
        </div>
        <div className="vision-card">
          <h2>OUR VISION</h2>
          <p>{siteConfig.aboutContent.vision}</p>
        </div>
      </section>

      {/* Company Values */}
      <section className="values-section">
        <h2>OUR VALUES</h2>
        <div className="values-grid">
          {siteConfig.aboutContent.values.map((value, index) => (
            <div key={index} className="value-item">
              <div className="value-number">{index + 1}</div>
              <p>{value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <h2>OUR LEADERSHIP TEAM</h2>
        <p className="section-intro">Meet the experienced professionals behind our success</p>
        <div className="team-grid">
          {siteConfig.teamMembers.map((member) => (
            <div key={member.id} className="team-card">
              <div className="team-avatar">👤</div>
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="team-experience">{member.experience} Experience</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-card">
          <h3>500+</h3>
          <p>Projects Completed</p>
        </div>
        <div className="stat-card">
          <h3>25+</h3>
          <p>Years of Experience</p>
        </div>
        <div className="stat-card">
          <h3>95%</h3>
          <p>Client Satisfaction</p>
        </div>
        <div className="stat-card">
          <h3>50M+</h3>
          <p>Sq. Ft. Constructed</p>
        </div>
      </section>

      {/* Company History */}
      <section className="history-section">
        <h2>OUR HISTORY</h2>
        <div className="history-content">
          <p>
            Founded in 1999, RAM Building Constructions started with a simple vision: to deliver exceptional 
            construction services with integrity and excellence. What began as a small family business has grown 
            into one of California's most trusted construction companies.
          </p>
          <p>
            Over the past two decades, we've successfully completed over 500 projects ranging from residential 
            homes to large-scale commercial developments. Our commitment to quality, safety, and customer 
            satisfaction has made us the preferred choice for homeowners, developers, and businesses throughout 
            the region.
          </p>
          <p>
            Today, RAM Building Constructions continues to lead the industry with innovative construction 
            methods, skilled craftsmen, and a dedication to sustainable building practices. We're proud of our 
            reputation and excited about the future projects we'll help bring to life.
          </p>
        </div>
      </section>
    </div>
  );
}
