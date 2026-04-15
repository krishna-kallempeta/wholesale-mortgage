interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  features: string[];
}

interface ServicesProps {
  services: Service[];
}

export const Services = ({ services }: ServicesProps) => {
  return (
    <section className="services">
      <h2 className="section-title">Services of RAM Building Constructions</h2>
      <p className="section-subtitle">
        Comprehensive Construction Solutions for All Your Needs
      </p>
      <div className="services-grid">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <div className="service-card-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul className="service-features">
              {service.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
