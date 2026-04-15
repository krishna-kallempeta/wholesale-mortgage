import { Link } from 'react-router-dom';

interface HeroProps {
  title: string;
  subtitle: string;
  image: string;
  buttonText?: string;
  buttonLink?: string;
}

export const HeroSection = ({
  title,
  subtitle,
  image,
  buttonText,
  buttonLink,
}: HeroProps) => {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 102, 204, 0.6), rgba(0, 102, 204, 0.6)), url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="hero-content">
        <h1>{title}</h1>
        <p className="subtitle">{subtitle}</p>
        {buttonLink && (
          <Link to={buttonLink} className="hero-button">
            {buttonText || 'Learn More'}
          </Link>
        )}
      </div>
    </section>
  );
};
