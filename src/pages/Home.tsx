import { HeroSection } from '../components/HeroSection';
import { Services } from '../components/Services';
import { Features } from '../components/Features';
import { Projects } from '../components/Projects';
import { Benefits } from '../components/Benefits';
import { Testimonials } from '../components/Testimonials';
import {
  heroData,
  servicesData,
  featuresData,
  projectsData,
  benefitsData,
  testimonialsData,
} from '../data/mockData';

export const Home = () => {
  return (
    <div>
      <HeroSection
        title={heroData[0].title}
        subtitle={heroData[0].subtitle}
        image={heroData[0].image}
        buttonText={heroData[0].buttonText}
        buttonLink={heroData[0].buttonLink}
      />
      <Services services={servicesData} />
      <Features features={featuresData} />
      <Projects projects={projectsData.slice(0, 3)} />
      <Benefits benefits={benefitsData} />
      <Testimonials testimonials={testimonialsData} />
    </div>
  );
};
