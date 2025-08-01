import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Code, 
  Briefcase, 
  User, 
  Download,
  Menu,
  X,
  ChevronRight,
  MapPin,
  Calendar,
  Award,
  Zap
} from 'lucide-react';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerChildren = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// Skills data
const skills = {
  "frontend": [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "React",
    "Redux",
    "Bootstrap",
    "Tailwind"
  ],
  "backend": [
    "JavaScript",
    "Node.js",
    "Express",
    "MongoDB",
    "Nest.js",
    "MySQL",
    "PostgreSQL",
    "GraphQL"
  ],
  "tools": [
    "TypeScript",
    "GraphQL",
    "Git",
    "git",
    "Kubernetes"
  ]
};

// Projects data
const projects = [
  {
    "name": "Alcovault",
    "description": "Full-stack auction platform with ReactJS frontend and Node.js backend, handling 350k+ requests daily with optimized API Gateway.",
    "technologies": [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    "github": "https://github.com/yourusername/project",
    "demo": "https://alcovault.com"
  },
  {
    "name": "TicketCoup",
    "description": "Modern ticketing platform built with Next.js and ReactJS, featuring admin dashboard and high-performance backend API.",
    "technologies": [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    "github": "https://github.com/yourusername/project",
    "demo": "https://ticketcoup.com"
  },
  {
    "name": "Whiskyfirst",
    "description": "Group purchase platform for whisky enthusiasts, subsidiary of Alcovault with full-stack React and Node.js implementation.",
    "technologies": [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],
    "github": "https://github.com/yourusername/project",
    "demo": "https://whiskyfirst.com"
  },
  {
    "name": "Bookstore Mobile App",
    "description": "Microservice-based mobile application for bookstore management, developed as graduation project with React Native and NestJS.",
    "technologies": [
      "React Native",
      "Node.js",
      "MongoDB",
      "Docker",
      "Kubernetes"
    ],
    "github": "https://github.com/yourusername/project",
    "demo": "https://demo-link.com"
  }
];

// Experience data
const experiences = [
  {
    "company": "Company",
    "position": "\nFullstack Developer",
    "period": "2022 - Present",
    "description": "Working on various projects and technologies.",
    "achievements": []
  }
];

// Navigation component
const Navigation = ({ activeSection, onNavigationClick, isOpen, setIsOpen }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: User },
    { id: 'about', label: 'About', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: Code },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 right-4 z-50 p-2 bg-white rounded-lg shadow-lg"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Navigation */}
      <nav className={`fixed left-0 top-0 h-full w-64 bg-white shadow-2xl transform transition-transform duration-300 z-40 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0`}>
        <div className="p-6">
          <div className="text-2xl font-bold gradient-text mb-8">NVT</div>
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigationClick(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                      activeSection === item.id
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

// Hero Section
const HeroSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerChildren}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          variants={fadeInUp}
          className="mb-8"
        >
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold float-animation">
            NVT
          </div>
        </motion.div>
        
        <motion.h1
          variants={fadeInUp}
          className="text-5xl md:text-7xl font-bold mb-4"
        >
          <span className="gradient-text">Nguyen Van Toan</span>
        </motion.h1>
        
        <motion.p
          variants={fadeInUp}
          className="text-xl md:text-2xl text-gray-600 mb-6"
        >
          Frontend Developer & UI/UX Enthusiast
        </motion.p>
        
        <motion.p
          variants={fadeInUp}
          className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto"
        >
          Experienced frontend developer with expertise in React, Next.js, and modern web technologies. 
          Passionate about creating responsive and user-friendly applications.
        </motion.p>
        
        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          <div className="flex items-center space-x-2 text-gray-600">
            <Calendar size={16} />
            <span>06/08/2000</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <MapPin size={16} />
            <span>Ho Chi Minh City</span>
          </div>
        </motion.div>
        
        <motion.div
          variants={fadeInUp}
          className="flex justify-center space-x-4 mb-8"
        >
          <a
            href="https://github.com/toanerrors"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-all"
          >
            <Github size={18} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/khanhnq146"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-all"
          >
            <Linkedin size={18} />
            <span className="hidden sm:inline">LinkedIn</span>
          </a>
        </motion.div>
        
        <motion.div
          variants={fadeInUp}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="#contact"
            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all flex items-center space-x-2"
          >
            <Mail size={16} />
            <span>Get In Touch</span>
          </a>
          <a
            href="/Resume_NguyenThanhThang.pdf"
            download
            className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-full hover:border-gray-400 transition-all flex items-center space-x-2"
          >
            <Download size={16} />
            <span>Download CV</span>
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
};

// About Section
const AboutSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerChildren}
      className="py-20 px-6 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            I'm a passionate developer with nearly 4 years of experience building scalable web applications. 
            I specialize in React ecosystem and have a strong background in both frontend and backend technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeInUp}>
            <h3 className="text-2xl font-bold mb-6">My Journey</h3>
            <div className="space-y-4 text-gray-600">
              <p>
                I started my development journey in 2019, and since then I've been continuously learning 
                and adapting to new technologies. My experience spans across various domains including 
                FinTech, Retail, and Banking sectors.
              </p>
              <p>
                I'm particularly passionate about creating user-centric applications that solve real-world problems. 
                My approach combines technical excellence with user experience design principles.
              </p>
              <p>
                Currently, I'm working on cutting-edge financial trading platforms while continuously 
                exploring new technologies like AI/ML integration in web applications.
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Technical Skills</h3>
              <div className="space-y-4">
                {Object.entries(skills).map(([category, skillList]) => (
                  <div key={category}>
                    <h4 className="font-medium text-gray-700 mb-2 capitalize">
                      {category === 'frontend' ? 'Frontend' : category === 'backend' ? 'Backend' : 'Tools'}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

// Experience Section
const ExperienceSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerChildren}
      className="py-20 px-6 bg-gray-50"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Work Experience</h2>
          <p className="text-xl text-gray-600">
            My professional journey building impactful solutions
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-xl p-8 shadow-lg card-hover"
            >
              <div className="md:flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">{exp.position}</h3>
                  <h4 className="text-xl text-blue-600 font-semibold">{exp.company}</h4>
                </div>
                <div className="flex items-center space-x-2 text-gray-500 mt-2 md:mt-0">
                  <Calendar size={16} />
                  <span>{exp.period}</span>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">{exp.description}</p>
              
              <div>
                <h5 className="font-semibold text-gray-800 mb-3 flex items-center">
                  <Award size={16} className="mr-2" />
                  Key Achievements
                </h5>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start space-x-2 text-gray-600">
                      <ChevronRight size={16} className="mt-0.5 text-blue-500 flex-shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// Projects Section
const ProjectsSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerChildren}
      className="py-20 px-6 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600">
            Some of the projects I've worked on that made an impact
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-xl p-8 shadow-lg border card-hover"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  project.status === 'Production' || project.status === 'Live'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {project.status}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4">{project.description}</p>
              
              <div className="mb-4">
                <div className="flex flex-wrap gap-2">
                  {(project.technologies || project.tech || []).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{project.company}</span>
                <span>{project.year}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

// Contact Section
const ContactSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={staggerChildren}
      className="py-20 px-6 bg-gradient-to-br from-blue-50 to-purple-50"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div variants={fadeInUp} className="mb-16">
          <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl text-gray-600">
            I'm always open to discussing new opportunities and interesting projects
          </p>
        </motion.div>

        <motion.div variants={fadeInUp} className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white p-8 rounded-xl shadow-lg card-hover">
            <Mail className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <a href="mailto:405toanerror2000@gmail.com" className="text-gray-600 hover:text-blue-500">
              405toanerror2000@gmail.com
            </a>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-lg card-hover">
            <Phone className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <a href="tel:+84869806" className="text-gray-600 hover:text-green-500">
              +84 869 806 ***</a>
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="flex justify-center space-x-6">
          <a
            href="https://github.com/toanerrors"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-gray-800 text-white px-6 py-3 rounded-full hover:bg-gray-700 transition-all"
          >
            <Github size={20} />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/khanhnq146"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-all"
          >
            <Linkedin size={20} />
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:405toanerror2000@gmail.com"
            className="flex items-center space-x-2 bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-600 transition-all"
          >
            <Mail size={20} />
            <span>Email Me</span>
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
};

// Main App Component
export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    let timeoutId = null;
    
    const handleScroll = () => {
      // Don't update active section if user is manually scrolling from navigation
      if (isScrolling) return;
      
      // Debounce scroll events
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      timeoutId = setTimeout(() => {
        const sections = ['home', 'about', 'experience', 'projects', 'contact'];
        const scrollPosition = window.scrollY;
        
        // If near top of page, set to home
        if (scrollPosition < 200) {
          setActiveSection('home');
          return;
        }

        // Check other sections with better offset calculation
        let currentSection = 'home';
        
        sections.slice(1).forEach((section) => {
          const element = document.getElementById(section);
          if (element) {
            const offsetTop = element.offsetTop;
            const threshold = 150; // Threshold for section detection

            if (scrollPosition >= offsetTop - threshold) {
              currentSection = section;
            }
          }
        });
        
        setActiveSection(currentSection);
      }, 10); // Small delay to debounce
    };

    window.addEventListener('scroll', handleScroll);
    // Call once to set initial state
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [isScrolling]);

  const scrollToSection = (sectionId) => {
    setIsScrolling(true);
    
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 80; // Account for any fixed headers
        const elementPosition = element.offsetTop;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
    
    // Reset scrolling flag after animation completes
    setTimeout(() => {
      setIsScrolling(false);
    }, 1000);
  };

  const handleNavigationClick = (sectionId) => {
    setActiveSection(sectionId);
    scrollToSection(sectionId);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Navigation 
        activeSection={activeSection} 
        onNavigationClick={handleNavigationClick}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
      />
      
      <main className="md:ml-64">
        <div id="home">
          <HeroSection />
        </div>
        <div id="about">
          <AboutSection />
        </div>
        <div id="experience">
          <ExperienceSection />
        </div>
        <div id="projects">
          <ProjectsSection />
        </div>
        <div id="contact">
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
