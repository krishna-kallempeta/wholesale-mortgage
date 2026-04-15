import { HeroSection } from '../components/HeroSection';
import { companyInfo, featuresData } from '../data/mockData';
import { Features } from '../components/Features';

export const About = () => {
  return (
    <div>
      <HeroSection
        title="About RAM WHOLESALE MORTGAGE"
        subtitle="Excellence in Construction, Excellence in Service"
        image="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop"
      />
      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 className="section-title">Our Story</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2rem',
            alignItems: 'center',
            marginBottom: '3rem',
          }}
        >
          <div>
            <img
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=400&fit=crop"
              alt="Company office"
              style={{ borderRadius: '8px' }}
            />
          </div>
          <div>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem', fontSize: '1.5rem' }}>
              {/* {companyInfo.name} */}
              RAM WHOLESALE MORTGAGE
            </h3>
            <p style={{ color: '#666', marginBottom: '1rem', lineHeight: '1.8' }}>
              {companyInfo.description}
            </p>
            <p style={{ color: '#666', marginBottom: '1rem', lineHeight: '1.8' }}>
              Since our founding in {companyInfo.founded}, we have been committed to delivering
              exceptional construction services. Our team of experienced professionals has successfully
              completed over {companyInfo.projects} projects for {companyInfo.clients} satisfied clients.
            </p>
          </div>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <h2 className="section-title">By The Numbers</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2rem',
            }}
          >
            <div style={{ textAlign: 'center', padding: '2rem', backgroundColor: '#f0f4f8', borderRadius: '8px' }}>
              <h3 style={{ color: '#0066cc', fontSize: '2.5rem' }}>{companyInfo.projects}</h3>
              <p style={{ color: '#666' }}>Projects Completed</p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem', backgroundColor: '#f0f4f8', borderRadius: '8px' }}>
              <h3 style={{ color: '#0066cc', fontSize: '2.5rem' }}>{companyInfo.clients}</h3>
              <p style={{ color: '#666' }}>Satisfied Clients</p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem', backgroundColor: '#f0f4f8', borderRadius: '8px' }}>
              <h3 style={{ color: '#0066cc', fontSize: '2.5rem' }}>{companyInfo.team}</h3>
              <p style={{ color: '#666' }}>Expert Team Members</p>
            </div>
            <div style={{ textAlign: 'center', padding: '2rem', backgroundColor: '#f0f4f8', borderRadius: '8px' }}>
              <h3 style={{ color: '#0066cc', fontSize: '2.5rem' }}>{companyInfo.founded}</h3>
              <p style={{ color: '#666' }}>Year Founded</p>
            </div>
          </div>
        </div>
      </section>

      <Features features={featuresData} />

      <section
        style={{
          padding: '4rem 2rem',
          maxWidth: '1200px',
          margin: '0 auto',
          backgroundColor: '#f0f4f8',
        }}
      >
        <h2 className="section-title">Our Mission & Vision</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>Mission</h3>
            <p style={{ color: '#666', lineHeight: '1.8' }}>
              To deliver high-quality construction services that exceed client expectations,
              creating lasting value through innovative solutions and unwavering commitment to excellence.
            </p>
          </div>
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '8px' }}>
            <h3 style={{ color: '#0066cc', marginBottom: '1rem' }}>Vision</h3>
            <p style={{ color: '#666', lineHeight: '1.8' }}>
              To be the leading construction company recognized for our expertise, integrity,
              and commitment to building communities and transforming dreams into outstanding structures.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
