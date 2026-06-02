import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import AnimatedSection from '../components/AnimatedSection';
import { Briefcase } from 'lucide-react';

interface Experience {
  company: string;
  position: string;
  period: string;
  description: string;
  highlights: string[];
}

const ExperienceSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const isTimelineInView = useInView(timelineRef, { once: true, amount: 0.2 });
  
  const experiences: Experience[] = [
    {
      company: 'Etegram',
      position: 'Backend Developer',
      period: 'Nov 2025',
      description: 'Architected banking-grade financial systems with real-time fraud prevention.',
      highlights: [
        'Architected High-Integrity Financial Ledger: Designed a banking-grade transaction engine',
        'Engineered Real-Time Fraud Prevention System: Built a multi-layered security infrastructure',
        'Developed Resilient Payment Architecture',
      ],
    },
    {
      company: 'Faschcom',
      position: 'Full Stack Developer (CTO)',
      period: 'Aug 2024 - Jan 2026',
      description: 'Led development teams and built robust trading platform integrations.',
      highlights: [
        'Designed and developed robust APIs for integration with third-party trading platforms',
        'Collaborated with multiple teams to launch robust products',
        'Analysed and troubleshot integration issues, ensuring seamless connectivity',
        'Contributed to the success of the team through leadership',
      ],
    },
    {
      company: 'Vosyn',
      position: 'Backend Developer (Intern)',
      period: 'May 2024 - Aug 2024',
      description: 'Developed APIs and integrations for a streaming platform.',
      highlights: [
        'Designed and developed robust APIs for integration with third-party streaming platforms',
        'Collaborated with Vosyn ML/AI Team and software development teams to align integrations',
        'Analysed and troubleshot integration issues, ensuring seamless connectivity',
        'Implemented best practices for API security and scalability',
      ],
    },
    {
      company: 'Juubix',
      position: 'Full Stack Developer (Intern)',
      period: 'Oct 2023 - Feb 2024',
      description: 'Built real-time communication solutions within a microservices architecture.',
      highlights: [
        'Wrote clean and scalable code for the frontend in Next.js',
        'Developed and integrated real-time communication solutions using Node.js and NestJS',
        'Documentation and CI/CD pipeline processes were written and duly followed',
        'Worked with teams of different people globally with proper professionalism',
      ],
    },
    {
      company: 'Microverse',
      position: 'Mentor (Volunteer)',
      period: 'Mar 2023 - Apr 2023',
      description: 'Mentored junior web developers and provided technical support.',
      highlights: [
        'Mentored junior web developers, providing technical support through code reviews',
        'Proposed improvements to code organisation to improve code quality and overall performance',
        'Provided advice and tips on maintaining motivation and longevity in the program',
      ],
    },
    {
      company: 'Personal Projects',
      position: 'Full Stack Web Developer',
      period: 'Mar 2020 - Present',
      description: 'Mastered intermediate and advanced full-stack development concepts through solo and collaborative projects.',
      highlights: [
        'Mastered Git and GitHub workflow through a myriad of solo and collaborative projects',
        'Excelled both independently and as part of dynamic teams',
        'Built projects spanning JavaScript, React, Ruby on Rails, and Python',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.3,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { 
        type: "spring", 
        stiffness: 100 
      }
    }
  };

  const highlightVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i: number) => ({ 
      opacity: 1, 
      x: 0,
      transition: { 
        delay: i * 0.1,
        duration: 0.3
      }
    })
  };

  const timelineLineVariants = {
    hidden: { height: 0 },
    visible: { 
      height: "100%",
      transition: { 
        duration: 1.5, 
        ease: "easeInOut" 
      }
    }
  };

  const timelineDotVariants = {
    hidden: { scale: 0 },
    visible: (i: number) => ({ 
      scale: 1,
      transition: { 
        delay: 0.5 + i * 0.2,
        type: "spring",
        stiffness: 300,
        damping: 15
      }
    })
  };

  return (
    <AnimatedSection 
      id="experience" 
      className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300"
      animation="fade"
    >
      <div className="container mx-auto px-4">
        <SectionTitle 
          title="Work Experience" 
          subtitle="My professional journey so far"
        />
        
        <div className="max-w-4xl mx-auto">
          <div className="relative ml-4 md:ml-12" ref={timelineRef}>
            {/* Animated timeline line */}
            <motion.div 
              className="absolute left-0 top-0 bottom-0 w-0.5 bg-blue-500 dark:bg-blue-400 -ml-0.5"
              variants={timelineLineVariants}
              initial="hidden"
              animate={isTimelineInView ? "visible" : "hidden"}
            />
            
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isTimelineInView ? "visible" : "hidden"}
              className="pl-8"
            >
              {experiences.map((exp, index) => (
                <motion.div
                  key={`${exp.company}-${exp.position}`}
                  className="mb-12 relative"
                  variants={itemVariants}
                >
                  {/* Timeline dot */}
                  <motion.div 
                    className="absolute -left-[43px] mt-1.5 w-8 h-8 bg-white dark:bg-gray-800 rounded-full border-2 border-blue-500 dark:border-blue-400 flex items-center justify-center"
                    variants={timelineDotVariants}
                    custom={index}
                    whileHover={{ 
                      scale: 1.2, 
                      boxShadow: "0 0 0 4px rgba(59, 130, 246, 0.3)"
                    }}
                  >
                    <Briefcase size={16} className="text-blue-500 dark:text-blue-400" />
                  </motion.div>
                  
                  <motion.div 
                    className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md"
                    whileHover={{ 
                      y: -5, 
                      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" 
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <div className="flex flex-col sm:flex-row justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {exp.position}
                      </h3>
                      <span className="text-blue-600 dark:text-blue-400 font-medium">
                        {exp.period}
                      </span>
                    </div>
                    
                    <h4 className="text-gray-700 dark:text-gray-300 font-medium mb-2">
                      {exp.company}
                    </h4>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {exp.description}
                    </p>
                    
                    <ul className="space-y-2">
                      {exp.highlights.map((highlight, idx) => (
                        <motion.li 
                          key={idx} 
                          className="flex items-start"
                          variants={highlightVariants}
                          custom={idx}
                        >
                          <motion.span 
                            className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 dark:bg-blue-400 mt-2 mr-2"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.3 + idx * 0.1 }}
                          />
                          <span className="text-gray-600 dark:text-gray-400">{highlight}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default ExperienceSection;