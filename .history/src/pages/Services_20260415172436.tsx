import { HeroSection } from '../components/HeroSection';
import { Services } from '../components/Services';
import { Projects } from '../components/Projects';
import { servicesData, projectsData } from '../data/mockData';

export const ServicesPage = () => {
  return (
    <div>
      <HeroSection
        title="Our Services"
        subtitle="Comprehensive Construction Solutions"
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop"
      />
      <Services services={servicesData} />

      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="section-title">Additional Services</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem',
          }}
        >
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>🎨 Design Consultation</h3>
            <p style={{ color: '#666' }}>Expert architectural and design consultation to bring your vision to life.</p>
          </div>
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>📊 Project Management</h3>
            <p style={{ color: '#666' }}>Complete project oversight ensuring timely completion and quality assurance.</p>
          </div>
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>♻️ Sustainable Building</h3>
            <p style={{ color: '#666' }}>Eco-friendly construction practices for a sustainable future.</p>
          </div>
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>🔧 Maintenance Services</h3>
            <p style={{ color: '#666' }}>Post-construction maintenance and support for optimal building performance.</p>
          </div>
        </div>
      </section>

      <Projects projects={projectsData} />
    </div>
  );
};
