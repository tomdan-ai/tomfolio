import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  liveLink?: string;
  githubLink?: string;
}

const ProjectsSection: React.FC = () => {
  const projects: Project[] = [
    {
      title: 'Renboot',
      description: 'A distributed hosting platform that schedules workloads across owner-operated machines, with health checks and failover for unreliable nodes.',
      technologies: ['Distributed Systems', 'Scheduling', 'Failover'],
      liveLink: 'https://renboot.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Avanomad — USSD Crypto',
      description: 'Hackathon-winning USSD crypto system on Avalanche C-Chain. Dial a code, swap fiat ↔ crypto — no internet or smartphone required. Bringing crypto access to everyone.',
      technologies: ['Solidity', 'AVAX C-Chain', 'Node.js', 'USSD'],
      liveLink: 'https://avanomad.vercel.app/',
      githubLink: 'https://github.com/tomdan-ai/avanomad',
    },
    {
      title: 'Atidam Pharmaceuticals',
      description: 'Built and maintained the web platform for a wholesale pharmaceutical distribution operation, spanning backend services and the frontend used day to day.',
      technologies: ['Full-Stack Development', 'Web Platform', 'Pharmaceuticals'],
      liveLink: 'https://atidampharmaceuticals.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Etegram',
      description: 'Banking-grade transaction engine with a high-integrity financial ledger, real-time fraud prevention, and resilient payment architecture.',
      technologies: ['Node.js', 'NestJS', 'PostgreSQL', 'Redis'],
      liveLink: 'https://www.etegram.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Juubix',
      description: 'Built real-time communication services in Node.js and NestJS within a microservices architecture, alongside frontend features in Next.js.',
      technologies: ['Next.js', 'Node.js', 'NestJS', 'Microservices'],
      liveLink: 'https://juubix.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Vosyn',
      description: 'AI-powered streaming platform. Designed and developed robust APIs for integration with third-party streaming platforms, collaborating with ML/AI teams.',
      technologies: ['Node.js', 'Python', 'REST APIs', 'AWS'],
      liveLink: 'https://vosyn.ai/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'GramVoice',
      description: 'VoIP and cloud telephony platform with Asterisk call routing, Nigerian number provisioning, and a browser softphone over WebRTC.',
      technologies: ['Node.js', 'Asterisk ARI', 'SIP', 'WebRTC'],
      liveLink: 'https://gramvoice.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Instant TF',
      description: 'Consumer fintech platform with wallet transfers on a double-entry ledger, payment integrations, and idempotent transaction handling.',
      technologies: ['Fintech', 'Payments', 'Ledger', 'Webhooks'],
      liveLink: 'https://instanttf.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Yfeey',
      description: 'Project website and product preview.',
      technologies: ['Web'],
      liveLink: 'https://yfeey.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Synapse Tech Studio',
      description: 'Training in vibe coding, prompt engineering, and AI automations for non-technical professionals.',
      technologies: ['AI', 'Prompt Engineering', 'Vibe Coding'],
      liveLink: 'https://synapsetechstudio.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Ndloo',
      description: 'Project website and product preview.',
      technologies: ['Web'],
      liveLink: 'https://ndloo.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
  ];

  return (
    <AnimatedSection id="projects" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 max-w-2xl">
            <h2 className="mb-3 text-3xl font-semibold text-gray-900 dark:text-white md:text-4xl">
              Selected projects
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Software across fintech, infrastructure, telephony, and applied AI
            </p>
          </div>

          <ol aria-label="Selected projects" className="border-b border-gray-200 dark:border-gray-700">
            {projects.map((project, index) => (
              <li
                key={project.title}
                className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-4 border-t border-gray-200 py-6 dark:border-gray-700 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:gap-x-6"
              >
                <span className="pt-1 font-mono text-xs text-blue-700 dark:text-blue-300">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="max-w-3xl text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {project.description}
                  </p>
                  <p className="mt-3 text-xs leading-5 text-gray-500 dark:text-gray-400">
                    <span className="mr-2 font-medium text-gray-700 dark:text-gray-300">Stack</span>
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="col-start-2 flex flex-wrap gap-x-5 gap-y-2 pt-4 text-sm sm:col-start-3 sm:flex-col sm:items-end sm:gap-3 sm:pt-1">
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.title}`}
                      className="inline-flex items-center gap-1.5 text-blue-700 transition-colors hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-blue-300 dark:hover:text-blue-200 dark:focus-visible:outline-blue-300"
                    >
                      Live
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source on GitHub`}
                      className="inline-flex items-center gap-1.5 text-gray-600 transition-colors hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:text-gray-400 dark:hover:text-white dark:focus-visible:outline-blue-300"
                    >
                      <Github size={14} aria-hidden="true" />
                      Code
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default ProjectsSection;