interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  location: string;
}

interface ProjectsProps {
  projects: Project[];
}

export const Projects = ({ projects }: ProjectsProps) => {
  return (
    <section className="projects">
      <h2 className="section-title">Our Portfolio</h2>
      <p className="section-subtitle">Showcasing Our Completed Projects</p>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} />
            <div className="project-card-content">
              <div className="project-category">{project.category}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-location">📍 {project.location}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
