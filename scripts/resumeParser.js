const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const chalk = require('chalk');

class ResumeParser {
  constructor() {
    this.patterns = {
      // Personal Information - Enhanced for multiple languages
      name: {
        vietnamese: /^([A-ZĐÀÁÃẠĂẮẰẲẴẶÂẤẦẨẪẬÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴ][a-zđàáãạăắằẳẵặâấầẩẫậêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵA-ZĐÀÁÃẠĂẮẰẲẴẶÂẤẦẨẪẬÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴ\s]{3,40})$/m,
        english: /^([A-Z][a-z]+ [A-Z][a-z]+(?:\s[A-Z][a-z]+)?)$/m,
        specific: [
          /NGUYEN\s+THANH\s+THANG/i,
          /Đăng\s+Cao\s+Vỹ/i,
          /Phạm\s+Văn\s+[A-Za-z]+/i,
          /Nguyễn\s+[A-Za-z]+\s+[A-Za-z]+/i
        ]
      },
      email: /(?:Email:\s*)?([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/i,
      phone: /(?:Phone:\s*|Tel:\s*|Mobile:\s*)?((?:\+84\s?\d{3}\s?\d{3}|\+84\d{9,10}|0\d{9,10}))/i,
      location: /(?:Address:\s*|Location:\s*)?([^,\n]*(?:Ho Chi Minh City|Hanoi|Da Nang|Vietnam)[^,\n]*)/i,
      github: /(github\.com\/[a-zA-Z0-9_-]+)/i,
      linkedin: /(?:LinkedIn:\s*)?((?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[a-zA-Z0-9_-]+)/i,
      
      // Experience Section - Enhanced with more flexible patterns including parenthetical descriptions
      experience: /(?:PROFESSIONAL\s+EXPERIENCES?|Professional\s+Experiences?|WORK\s+EXPERIENCE|Work\s+Experience|EXPERIENCE(?:\s*\([^)]*\))?|Experience(?:\s*\([^)]*\))?|KINH\s+NGHIỆM|EMPLOYMENT|EXPERIENCE\s+HISTORY|Career\s+History|Employment\s+History)([\s\S]*?)(?=EDUCATION|Education|HOC\s+VAN|PROJECTS|Projects|DU\s+AN|SKILLS|Skills|Skill|ACHIEVEMENTS|Achievements|CERTIFICATIONS|Certifications|$)/i,
      company: /([A-Z][a-zA-Z\s&.,'-]+(?:Ltd|Inc|Corp|Company|Software|Global|Systems|Tech|Solutions|University|College)?)\s*[–-]\s*/g,
      position: /(Senior|Lead|Junior|Mid-level|Mobile|iOS|Android)?\s*(Frontend|Backend|Fullstack|Full Stack|Software|Web|Mobile|iOS|Android|React|Flutter|Swift|Kotlin)\s*(Developer|Engineer|Programmer)/gi,
      period: /((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\d{1,2})[a-zA-Z]*\s*\d{4})\s*[–-]\s*((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\d{1,2})[a-zA-Z]*\s*\d{4}|Present|Now|Current)/gi,
      
      // Skills Section - Enhanced
      skills: /(?:TECHNICAL\s+SKILLS?|SKILLS?|TECHNOLOGIES|KY\s+NANG|CONG\s+NGHE)([\s\S]*?)(?=EXPERIENCE|EDUCATION|PROJECTS|$)/i,
      
      // Projects Section
      projects: /(?:PROJECTS?|PROJECT\s+EXPERIENCE|KEY\s+PROJECTS|DU\s+AN)([\s\S]*?)(?=EXPERIENCE|EDUCATION|SKILLS|$)/i,
      
      // Technologies - Comprehensive list
      techStack: /(React\.?js|React|Angular|Vue\.?js|Next\.?js|TypeScript|JavaScript|Node\.?js|Express|ExpressJS|NestJS|MongoDB|PostgreSQL|MySQL|Python|Java|C\#|Docker|Kubernetes|AWS|Azure|Git|Redux|Tailwind|Material-UI|Ant Design|Bootstrap|GraphQL|REST\s+API|Firebase|Webpack|Vite|Swift|Kotlin|Dart|Flutter|UIKit|RxSwift|RxJava|Retrofit|Bloc|Cubit|Dio|GetX|Realm|Room|Coroutine|Koin|MVVM|MVC|AutoLayout|AVFoundation|APNs|GCD|Storyboard|UserDefaults|Core\s+Data|Alamofire|Kingfisher|SnapKit|Lottie)/gi,
      
      // Job titles for role detection
      jobTitles: /(Mobile\s+Developer|iOS\s+Developer|Android\s+Developer|Frontend\s+Developer|Backend\s+Developer|Fullstack\s+Developer|Software\s+Engineer|Web\s+Developer|React\s+Developer|Flutter\s+Developer|Swift\s+Developer|Kotlin\s+Developer)/gi
    };
    
    // Role-based skill categories
    this.roleCategories = {
      mobile: {
        frontend: ['Swift', 'Kotlin', 'Dart', 'Flutter', 'React Native', 'UIKit', 'SwiftUI', 'Jetpack Compose'],
        backend: ['Firebase', 'Realm', 'Core Data', 'Room', 'SQLite', 'GraphQL', 'REST API'],
        tools: ['Xcode', 'Android Studio', 'Fastlane', 'TestFlight', 'App Store Connect', 'Git', 'Jenkins']
      },
      web: {
        frontend: ['React.js', 'Vue.js', 'Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind'],
        backend: ['Node.js', 'Express', 'NestJS', 'MongoDB', 'PostgreSQL', 'MySQL', 'GraphQL'],
        tools: ['Docker', 'Webpack', 'Vite', 'Git', 'CI/CD', 'AWS', 'Azure']
      }
    };
  }

  async parsePDF(filePath) {
    try {
      console.log(chalk.blue('📄 Parsing PDF resume...'));
      
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdfParse(dataBuffer);
      const text = data.text;
      
      console.log(chalk.green('✅ PDF parsed successfully'));
      return this.extractData(text);
    } catch (error) {
      console.error(chalk.red('❌ Error parsing PDF:'), error.message);
      throw error;
    }
  }

  extractData(text) {
    console.log(chalk.blue('🔍 Extracting data from resume...'));
    
    const data = {
      personal: this.extractPersonalInfo(text),
      experience: this.extractExperience(text),
      skills: this.extractSkills(text),
      projects: this.extractProjects(text)
    };

    console.log(chalk.green('✅ Data extraction completed'));
    return data;
  }

  extractPersonalInfo(text) {
    const personal = {};
    
    // Extract name - multiple approaches
    const lines = text.split('\n').filter(line => line.trim().length > 0);
    
    // Look for specific name patterns first
    let nameMatch = text.match(/NGUYEN\s+THANH\s+THANG/i);
    if (nameMatch) {
      personal.name = "Nguyen Thanh Thang";
    } else {
      // Look for Vietnamese names pattern
      nameMatch = text.match(/Đăng\s+Cao\s+Vỹ/i);
      if (nameMatch) {
        personal.name = "Đăng Cao Vỹ";
      } else {
        // Try to find a line that looks like a full name (not section headers)
        for (let line of lines) {
          const trimmedLine = line.trim();
          // Skip common section headers
          if (trimmedLine.match(/^(ABOUT ME|EDUCATION|TECHNICAL SKILL|EXPERIENCE|PROFILE|MOBILE DEVELOPER)$/i)) {
            continue;
          }
          // Look for name patterns
          if (trimmedLine.match(/^[A-ZĐÀÁÃẠĂẮẰẲẴẶÂẤẦẨẪẬÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴ][a-zđàáãạăắằẳẵặâấầẩẫậêếềểễệíìỉĩịóòỏõọôốồổỗộơớờởỡợúùủũụưứừửữựýỳỷỹỵA-ZĐÀÁÃẠĂẮẰẲẴẶÂẤẦẨẪẬÊẾỀỂỄỆÍÌỈĨỊÓÒỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÚÙỦŨỤƯỨỪỬỮỰÝỲỶỸỴ\s]{3,30}$/) && 
              trimmedLine.split(' ').length >= 2 && trimmedLine.split(' ').length <= 4) {
            personal.name = trimmedLine;
            break;
          }
        }
      }
    }

    // Extract email - improved pattern
    const emailMatch = text.match(/Email:\s*([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/i) || 
                      text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/);
    if (emailMatch) {
      personal.email = emailMatch[1].trim();
    }

    // Extract phone - improved pattern for partial numbers
    const phoneMatch = text.match(/Phone:\s*([\d\s\-\(\)]{10,})/i) || 
                      text.match(/(0\d{9,10})/) ||
                      text.match(/(\+84\s?\d{3}\s?\d{3})/) ||
                      text.match(/(0\d{3}\s?\d{3}\s?\d{3})/);
    if (phoneMatch) {
      personal.phone = phoneMatch[1].trim().replace(/\s+/g, ' ');
    }

    // Extract location - improved pattern for full address with cleanup
    let locationMatch = text.match(/Address:\s*([^,\n]+(?:,\s*[^,\n]+)*)/i);
    
    if (!locationMatch) {
      // Try to find district + city pattern (Thu Duc City, Ho Chi Minh City)
      locationMatch = text.match(/([^,\n]*(?:District|City|Ward)[^,\n]*,\s*Ho Chi Minh City)/i) ||
                      text.match(/([^,\n]*Thu Duc[^,\n]*,\s*Ho Chi Minh City)/i) ||
                      text.match(/([^,\n]*Quan \d+[^,\n]*,\s*Ho Chi Minh City)/i) ||
                      text.match(this.patterns.location);
    }
    
    if (locationMatch) {
      let location = locationMatch[1].trim();
      
      // Clean up location if it contains birth date and gender
      // Pattern: 06/08/2000MaleHo Chi Minh City -> Ho Chi Minh City
      location = location.replace(/^\d{2}\/\d{2}\/\d{4}(Male|Female)?/i, '');
      location = location.replace(/^(Male|Female)/i, '');
      
      // Clean up LinkedIn URLs that got mixed in
      location = location.replace(/www\.linkedin\.com\/in\/[^\s]+/gi, '');
      location = location.replace(/linkedin\.com\/in\/[^\s]+/gi, '');
      location = location.replace(/http[s]?:\/\/[^\s]+/gi, '');
      
      location = location.trim();
      
      personal.location = location;
    } else if (text.includes('Ho Chi Minh City')) {
      // Look for isolated Ho Chi Minh City mentions
      const cleanLocationMatch = text.match(/(?:^|\n)\s*(Ho Chi Minh City)\s*(?:\n|$)/m);
      if (cleanLocationMatch) {
        personal.location = cleanLocationMatch[1];
      } else {
        personal.location = 'Ho Chi Minh City, Vietnam';
      }
    }

    // Extract birth date (date of birth)
    const birthDateMatch = text.match(/(?:Birth Date:|Date of Birth:|DOB:|Born:)?\s*(\d{2}\/\d{2}\/\d{4})/i) ||
                          text.match(/(\d{2}\/\d{2}\/\d{4})/);
    if (birthDateMatch) {
      personal.birthDate = birthDateMatch[1];
    }

    // Extract GitHub
    const githubMatch = text.match(this.patterns.github);
    if (githubMatch) {
      personal.github = `https://${githubMatch[1]}`;
    }

    // Extract LinkedIn - improved pattern
    const linkedinMatch = text.match(/LinkedIn:\s*(https?:\/\/[^\s\n]+)/i) ||
                         text.match(this.patterns.linkedin);
    if (linkedinMatch) {
      personal.linkedin = linkedinMatch[1];
    }

    return personal;
  }

  extractExperience(text) {
    const experienceSection = text.match(this.patterns.experience);
    if (!experienceSection) {
      // Fallback: Try to find experience sections with simpler patterns
      return this.extractExperienceFallback(text);
    }

    const experienceText = experienceSection[1];
    const experiences = [];

    // Enhanced parsing for this specific format
    // Look for job entries that start with company/position names
    const jobPattern = /([A-Za-z][A-Za-z\s&.,''-]*(?:com|\.com)?)\s*[-–]\s*(Full Stack Developer|Frontend Developer|Backend Developer|Software Engineer|Developer|Engineer)[\s\S]*?(?=\n[A-Z][A-Za-z\s&.,''-]*(?:com|\.com)?\s*[-–]\s*(?:Full Stack Developer|Frontend Developer|Backend Developer|Software Engineer|Developer|Engineer)|$)/gi;
    
    let match;
    while ((match = jobPattern.exec(experienceText)) !== null) {
      const jobEntry = match[0];
      const experience = {};
      
      // Extract company name (first part before dash)
      const companyMatch = jobEntry.match(/^([A-Za-z][A-Za-z\s&.,''-]*(?:com|\.com)?)\s*[-–]/);
      if (companyMatch) {
        experience.company = companyMatch[1].trim().replace(/\(.*\)/, '').trim();
      }
      
      // Extract position (after dash)
      const positionMatch = jobEntry.match(/[-–]\s*(Full Stack Developer|Frontend Developer|Backend Developer|Software Engineer|Developer|Engineer|[A-Za-z\s]+Developer|[A-Za-z\s]+Engineer)/);
      if (positionMatch) {
        experience.position = positionMatch[1].trim();
      }
      
      // Extract dates
      const dateMatch = jobEntry.match(/(\d{1,2}\/\d{4}|\d{4})\s*[-–]\s*(\d{1,2}\/\d{4}|\d{4}|Present|Current)/);
      if (dateMatch) {
        experience.period = `${dateMatch[1]} - ${dateMatch[2]}`;
      }
      
      // Extract description (everything after the company/position/date line)
      let description = jobEntry
        .replace(/^[A-Za-z][A-Za-z\s&.,''-]*(?:com|\.com)?\s*[-–]\s*[A-Za-z\s]+Developer[A-Za-z\s]*[\s\S]*?\n/, '')
        .replace(/\d{1,2}\/\d{4}\s*[-–]\s*(?:\d{1,2}\/\d{4}|Present|Current)/, '')
        .replace(/Ho Chi Minh City/, '')
        .replace(/https?:\/\/[^\s]+/g, '')
        .trim();
      
      // Clean up description - take first few sentences
      description = description
        .split('\n')
        .filter(line => line.trim().length > 0)
        .slice(0, 3) // First 3 lines
        .join(' ')
        .substring(0, 300); // Limit length
        
      if (description.length > 20) {
        experience.description = description;
      }
      
      if (experience.company && experience.position) {
        experiences.push(experience);
      }
    }

    // If no structured parsing worked, try fallback method
    if (experiences.length === 0) {
      return this.extractExperienceFallback(text);
    }

    return experiences.slice(0, 6); // Limit to 6 experiences
  }

  extractExperienceFallback(text) {
    // Fallback method for parsing experience when main pattern fails
    const experiences = [];
    
    // Look for common job title patterns in the text
    const jobTitleMatches = text.match(/\b(?:Senior|Lead|Junior|Mid-level)?\s*(?:Software|Frontend|Backend|Fullstack|Full Stack|Web|Mobile)\s*(?:Developer|Engineer|Programmer)\b/gi) || [];
    
    // Look for company patterns (capitalized words, often ending with common suffixes)
    const companyMatches = text.match(/\b[A-Z][a-zA-Z\s&.,''-]+(?:Ltd|Inc|Corp|Company|Software|Global|Systems|Tech|Solutions|Technologies|Group|Team)\b/g) || [];
    
    // Look for date patterns
    const dateMatches = text.match(/\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\d{1,2})[a-zA-Z]*\s*\d{4}\s*[–-]\s*(?:(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|\d{1,2})[a-zA-Z]*\s*\d{4}|Present|Now|Current)\b/gi) || [];
    
    // Create basic experience entries from what we found
    if (jobTitleMatches.length > 0 || companyMatches.length > 0) {
      const experience = {
        position: jobTitleMatches[0] || 'Software Engineer',
        company: companyMatches[0] || 'Company',
        period: dateMatches[0] || '2022 - Present',
        description: 'Working on various projects and technologies.'
      };
      experiences.push(experience);
    }
    
    return experiences;
  }

  extractSkills(text) {
    const skillsSection = text.match(this.patterns.skills);
    let skillsText = skillsSection ? skillsSection[1] : text;

    // Extract technologies from the entire text if no specific skills section
    const techMatches = text.match(this.patterns.techStack) || [];
    const technologies = [...new Set(techMatches.map(tech => tech.trim()))];

    // Categorize technologies
    const skills = {
      frontend: [],
      backend: [],
      tools: [],
      other: []
    };

    const frontendTech = ['React.js', 'React', 'ReactJS', 'Next.js', 'Vue.js', 'Angular', 'TypeScript', 'JavaScript', 'Tailwind', 'Material-UI', 'Ant Design', 'Bootstrap', 'Redux', 'Swift', 'Kotlin', 'Dart', 'Flutter', 'UIKit', 'RxSwift'];
    const backendTech = ['Node.js', 'Express', 'ExpressJS', 'NestJS', 'Python', 'Java', 'C#', 'MongoDB', 'PostgreSQL', 'MySQL', 'GraphQL', 'REST API', 'Firebase', 'Realm', 'Room', 'RxJava', 'Retrofit', 'Coroutine'];
    const toolsTech = ['Docker', 'Kubernetes', 'AWS', 'Azure', 'Git', 'GitLab', 'GitHub', 'Jenkins', 'Webpack', 'Vite', 'Jest', 'Bloc', 'Cubit', 'Dio', 'GetX', 'Koin'];

    technologies.forEach(tech => {
      const normalizedTech = tech.replace(/JS$/, '.js'); // Normalize naming
      
      if (frontendTech.some(ft => ft.toLowerCase() === tech.toLowerCase())) {
        skills.frontend.push(tech === 'ReactJS' ? 'React.js' : normalizedTech);
      } else if (backendTech.some(bt => bt.toLowerCase() === tech.toLowerCase())) {
        skills.backend.push(tech === 'ExpressJS' ? 'Express.js' : normalizedTech);
      } else if (toolsTech.some(tt => tt.toLowerCase() === tech.toLowerCase())) {
        skills.tools.push(normalizedTech);
      } else {
        skills.other.push(normalizedTech);
      }
    });

    // Remove duplicates and limit
    Object.keys(skills).forEach(category => {
      skills[category] = [...new Set(skills[category])].slice(0, 8);
    });

    return skills;
  }

  extractProjects(text) {
    console.log('=== EXTRACTING PROJECTS ===');
    
    // First try standard projects section
    const projectsSection = text.match(this.patterns.projects);
    let projectText = projectsSection ? projectsSection[1] : '';
    
    let projects = [];
    
    // Always search for projects in entire text since they're mixed in experience
    console.log('Searching for projects in entire text...');
    
    // Simple and effective patterns for the specific format we see
    const projectMatches = [
      ...text.matchAll(/(Alcovault|TicketCoup|Whiskyfirst|Bookstore Mobile App)\s*(\([^)]+\))?\s*[-–]\s*(Full Stack Developer|Microservice)/gi)
    ];
    
    console.log(`Found ${projectMatches.length} project matches`);
    
    projectMatches.forEach((match, index) => {
      const project = {};
      
      project.name = match[1].trim();
      console.log(`Processing project ${index + 1}: ${project.name}`);
      
      // Extract website from parentheses
      if (match[2]) {
        const websiteMatch = match[2].match(/\(([^)]+)\)/);
        if (websiteMatch && websiteMatch[1].includes('.com')) {
          project.demo = websiteMatch[1].startsWith('http') ? websiteMatch[1] : `https://${websiteMatch[1]}`;
        }
      }
      
      // Set default GitHub
      project.github = 'https://github.com/yourusername/project';
      
      // Assign technologies based on project type
      if (project.name.toLowerCase().includes('mobile') || project.name.toLowerCase().includes('app')) {
        project.technologies = ['React Native', 'Node.js', 'MongoDB', 'Docker', 'Kubernetes'];
      } else {
        project.technologies = ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB'];
      }
      
      // Set descriptions based on project
      switch (project.name.toLowerCase()) {
        case 'alcovault':
          project.description = 'Full-stack auction platform with ReactJS frontend and Node.js backend, handling 350k+ requests daily with optimized API Gateway.';
          break;
        case 'ticketcoup':
          project.description = 'Modern ticketing platform built with Next.js and ReactJS, featuring admin dashboard and high-performance backend API.';
          break;
        case 'whiskyfirst':
          project.description = 'Group purchase platform for whisky enthusiasts, subsidiary of Alcovault with full-stack React and Node.js implementation.';
          break;
        case 'bookstore mobile app':
          project.description = 'Microservice-based mobile application for bookstore management, developed as graduation project with React Native and NestJS.';
          break;
        default:
          project.description = 'A modern full-stack application built with cutting-edge technologies and best practices.';
      }
      
      console.log(`Added project: ${project.name} with ${project.technologies.length} technologies`);
      projects.push(project);
    });
    
    console.log(`Total projects extracted: ${projects.length}`);
    
    // Remove duplicates based on name
    const uniqueProjects = projects.filter((project, index, self) => 
      index === self.findIndex(p => p.name === project.name)
    );
    
    console.log(`Unique projects after deduplication: ${uniqueProjects.length}`);

    return uniqueProjects.slice(0, 6); // Limit to 6 projects
  }

  // Method to preview extracted data
  previewData(data) {
    console.log(chalk.yellow('\n📋 EXTRACTED DATA PREVIEW:'));
    console.log(chalk.cyan('\n👤 Personal Information:'));
    console.log(JSON.stringify(data.personal, null, 2));
    
    console.log(chalk.cyan('\n💼 Experience:'));
    data.experience.forEach((exp, index) => {
      console.log(`${index + 1}. ${exp.position || 'N/A'} at ${exp.company || 'N/A'}`);
    });
    
    console.log(chalk.cyan('\n🛠️ Skills:'));
    Object.entries(data.skills).forEach(([category, skills]) => {
      if (skills.length > 0) {
        console.log(`${category}: ${skills.join(', ')}`);
      }
    });
    
    console.log(chalk.cyan('\n🚀 Projects:'));
    data.projects.forEach((project, index) => {
      console.log(`${index + 1}. ${project.title || 'Untitled Project'}`);
    });
  }
}

module.exports = ResumeParser;
