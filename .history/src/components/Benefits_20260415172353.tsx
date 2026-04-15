interface Benefit {
  id: number;
  icon: string;
  title: string;
  items: string[];
}

interface BenefitsProps {
  benefits: Benefit[];
}

export const Benefits = ({ benefits }: BenefitsProps) => {
  return (
    <section className="benefits">
      <h2 className="section-title">Benefits of Choosing RAM</h2>
      <p className="section-subtitle">What Makes Us Different</p>
      <div className="benefits-grid">
        {benefits.map((benefit) => (
          <div key={benefit.id} className="benefit-card">
            <div className="benefit-icon">{benefit.icon}</div>
            <h3>{benefit.title}</h3>
            <ul>
              {benefit.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
