import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import AnimatedSection from '../components/AnimatedSection';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveLink?: string;
  githubLink?: string;
}

const ProjectsSection: React.FC = () => {
  const projects: Project[] = [
    {
      title: 'Voysa — SUI On Campus',
      description: 'Hackathon-winning on-chain watchdog for SUI providing instant fraud detection and pump potential scores. Designed and developed Smart Contracts with seamless backend integration.',
      image: 'https://api.microlink.io/?url=https://voysa.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
      technologies: ['SUI', 'Move', 'TypeScript', 'Smart Contracts'],
      liveLink: 'https://voysa.vercel.app/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Avanomad — USSD Crypto',
      description: 'Hackathon-winning USSD crypto system on Avalanche C-Chain. Dial a code, swap fiat ↔ crypto — no internet or smartphone required. Bringing crypto access to everyone.',
      image: 'https://api.microlink.io/?url=https://avanomad.vercel.app&screenshot=true&meta=false&embed=screenshot.url',
      technologies: ['Solidity', 'AVAX C-Chain', 'Node.js', 'USSD'],
      liveLink: 'https://avanomad.vercel.app/',
      githubLink: 'https://github.com/tomdan-ai/avanomad',
    },
    {
      title: 'PropellantHR',
      description: 'Blockchain credential minting system with user abstractions and relayer services for a gasless experience. Smart contracts for verifiable credential issuance.',
      image: 'https://api.microlink.io/?url=https://propellanthr.com&screenshot=true&meta=false&embed=screenshot.url',
      technologies: ['Smart Contracts', 'Relayer Services', 'User Abstraction', 'Blockchain'],
      liveLink: 'https://propellanthr.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Etegram',
      description: 'Banking-grade payment platform with high-integrity financial ledger, real-time fraud prevention, and resilient payment architecture trusted by 2.2K+ businesses.',
      image: 'https://api.microlink.io/?url=https://www.etegram.com&screenshot=true&meta=false&embed=screenshot.url',
      technologies: ['Node.js', 'NestJS', 'PostgreSQL', 'Redis'],
      liveLink: 'https://www.etegram.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Faschcom',
      description: 'Complete digital ecosystem — enterprise tech solutions, marketplace, and talent network. Built as CTO leading multiple teams to launch with 15K+ active users.',
      image: 'https://api.microlink.io/?url=https://faschcom.com&screenshot=true&meta=false&embed=screenshot.url',
      technologies: ['Next.js', 'Node.js', 'Microservices', 'API Integration'],
      liveLink: 'https://faschcom.com/',
      githubLink: 'https://github.com/tomdan-ai',
    },
    {
      title: 'Vosyn',
      description: 'AI-powered streaming platform. Designed and developed robust APIs for integration with third-party streaming platforms, collaborating with ML/AI teams.',
      image: 'https://api.microlink.io/?url=https://vosyn.ai&screenshot=true&meta=false&embed=screenshot.url',
      technologies: ['Node.js', 'Python', 'REST APIs', 'AWS'],
      liveLink: 'https://vosyn.ai/',
      githubLink: 'https://github.com/tomdan-ai',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        type: "spring",
        stiffness: 100
      },
    }),
    hover: {
      y: -10,
      transition: {
        duration: 0.3,
        type: "spring",
        stiffness: 200
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 1 },
    hover: { 
      scale: 1.1,
      transition: { duration: 0.4 }
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    hover: { 
      opacity: 1,
      transition: { duration: 0.3 }
    }
  };

  const techBadgeVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.05,
        duration: 0.2
      }
    })
  };

  return (
    <AnimatedSection id="projects" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="Highlighted Projects" 
          subtitle="A collection of my most notable projects"
        />
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-700 group"
              variants={cardVariants}
              custom={index}
              whileHover="hover"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="h-52 overflow-hidden relative">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top"
                  variants={imageVariants}
                  loading="lazy"
                />
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-between p-4"
                  variants={overlayVariants}
                >
                  <div className="flex gap-3">
                    {project.liveLink && (
                      <motion.a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-full bg-white/20 text-white backdrop-blur-sm text-sm font-medium flex items-center gap-1.5"
                        aria-label="View Live"
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.4)" }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <ExternalLink size={14} />
                        Live
                      </motion.a>
                    )}
                    {project.githubLink && (
                      <motion.a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-full bg-white/20 text-white backdrop-blur-sm text-sm font-medium flex items-center gap-1.5"
                        aria-label="View Source"
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.4)" }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Github size={14} />
                        Code
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              </div>
              
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <motion.span
                      key={`${project.title}-${tech}`}
                      className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-800"
                      variants={techBadgeVariants}
                      custom={idx}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: "rgb(59, 130, 246)",
                        color: "white"
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default ProjectsSection;