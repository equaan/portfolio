import { ArrowUpRight, FileText, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

type Project = {
  number: string;
  field: string;
  title: string;
  description: string;
  tech: string[];
  github: string;
  caseStudy?: string;
};

const projects: Project[] = [
  {
    number: '01',
    field: 'Platform engineering / internship',
    title: 'Backstage IDP for Multi-Cloud Provisioning',
    description: 'At Opt IT, I worked across a Backstage app, a template catalog, and reusable Terraform modules. Templates render selected files and open client-repository pull requests for review.',
    tech: ['Backstage.io', 'Terraform', 'Nunjucks', 'GitHub Actions', 'AWS', 'Azure', 'GCP'],
    github: 'https://github.com/equaan/backstage',
    caseStudy: '/projects/backstage-idp',
  },
  {
    number: '02',
    field: 'DevSecOps / course project',
    title: 'Local Guide Booking System',
    description: 'A Flask booking app used to build a delivery path from Jenkins checks and scans to immutable Docker images, GitOps updates, and monitoring in a single-node local K3s lab.',
    tech: ['Flask', 'Jenkins', 'Docker', 'K3s', 'Argo CD', 'Helm', 'Ansible', 'Prometheus', 'Grafana', 'SonarQube', 'Trivy'],
    github: 'https://github.com/equaan/local-guide-booking',
    caseStudy: '/projects/local-guide-booking',
  },
  {
    number: '03',
    field: 'Cloud infrastructure / personal project',
    title: 'Cloud Cost Optimization Engine',
    description: 'A Bash and AWS CLI script selects Jenkins build logs dated today and copies them to Amazon S3. The repository describes lifecycle-based retention, but includes no cost measurement.',
    tech: ['Shell Scripting', 'AWS CLI', 'Amazon S3', 'Jenkins', 'Linux cron'],
    github: 'https://github.com/equaan/cloud-cost-optimization',
    caseStudy: '/projects/cloud-cost-optimization',
  },
  {
    number: '04',
    field: 'Containers',
    title: 'MERN Stack Container Architecture',
    description: 'A three-tier MERN application packaged with Docker and Docker Compose, using custom Dockerfiles and a shared bridge network for service communication.',
    tech: ['Docker', 'Docker Compose', 'Node.js', 'React', 'MongoDB'],
    github: 'https://github.com/equaan/The-Container-Architecture',
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="selected-work-section" aria-labelledby="projects-heading">
      <div className="selected-work-shell">
        <header className="selected-work-heading">
          <div>
            <p className="atlas-kicker">Selected work / 04</p>
            <h2 id="projects-heading">Projects</h2>
          </div>
          <p>Project notes on the systems, implementation choices, and limits behind the work.</p>
        </header>

        <div className="selected-work-list">
          {projects.map((project) => (
            <article className="project-row" key={project.number}>
              <span className="project-number" aria-hidden="true">{project.number}</span>
              <div className="project-copy">
                <p className="project-field">{project.field}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-tools" aria-label={`${project.title} tools`}>
                  {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
                </ul>
                <div className="project-actions">
                  {project.caseStudy && (
                    <Button asChild variant="outline" className="project-action">
                      <Link to={project.caseStudy} aria-label={`Read the ${project.title} case study`}>
                        <FileText aria-hidden="true" />
                        Read case study
                        <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </Button>
                  )}
                  <Button asChild variant="ghost" className="project-action project-source-action">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                    >
                      <Github aria-hidden="true" />
                      Source on GitHub
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
