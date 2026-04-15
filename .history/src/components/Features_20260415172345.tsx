interface Feature {
  id: number;
  title: string;
  description: string;
  image: string;
}

interface FeaturesProps {
  features: Feature[];
}

export const Features = ({ features }: FeaturesProps) => {
  return (
    <section className="features">
      <h2 className="section-title">Why Choose RAM Building Constructions</h2>
      <p className="section-subtitle">Quality Assurance and Professional Excellence</p>
      <div className="features-grid">
        {features.map((feature) => (
          <div key={feature.id} className="feature-item">
            <img src={feature.image} alt={feature.title} />
            <div className="feature-item-content">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
