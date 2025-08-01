const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

class IntelligentSourceUpdater {
  constructor() {
    this.appJsxPath = path.join(process.cwd(), 'src', 'App.jsx');
    this.backupDir = path.join(process.cwd(), 'backups');
  }

  async updatePortfolio(parsedData) {
    try {
      console.log(chalk.blue('🔄 Updating portfolio source code...'));
      
      const data = parsedData.data || parsedData;
      
      // Read current App.jsx
      const currentContent = await fs.readFile(this.appJsxPath, 'utf8');
      let updatedContent = currentContent;

      // Update personal information
      if (data.personal) {
        console.log(chalk.gray('  📝 Updating personal information...'));
        updatedContent = this.updatePersonalInfo(updatedContent, data.personal);
        console.log(chalk.green('  ✅ Personal information updated'));
      }

      // Update skills
      if (data.skills) {
        console.log(chalk.gray('  🛠️ Updating skills...'));
        updatedContent = this.updateSkills(updatedContent, data.skills);
        console.log(chalk.green('  ✅ Skills updated'));
      }

      // Update experience
      if (data.experience) {
        console.log(chalk.gray('  💼 Updating work experience...'));
        updatedContent = this.updateExperience(updatedContent, data.experience);
        console.log(chalk.green('  ✅ Experience updated'));
      }

      // Update projects
      if (data.projects) {
        console.log(chalk.gray('  🚀 Updating projects...'));
        updatedContent = this.updateProjects(updatedContent, data.projects);
        console.log(chalk.green('  ✅ Projects updated'));
      }

      // Write updated content
      await fs.writeFile(this.appJsxPath, updatedContent, 'utf8');

      return {
        success: true,
        strategy: { type: 'comprehensive_update', reason: 'Standard update completed' }
      };

    } catch (error) {
      console.error(chalk.red('❌ Error updating portfolio:'), error.message);
      throw error;
    }
  }

  updatePersonalInfo(content, personalInfo) {
    // Update name in the hero section
    if (personalInfo.name) {
      // Keep Vietnamese characters - only remove special symbols, not letters
      const cleanName = personalInfo.name.replace(/[^\p{L}\s]/gu, '').trim();
      if (cleanName && cleanName !== 'Project') {
        // Update gradient-text name
        content = content.replace(
          /(<span className="gradient-text">)[^<]+(<\/span>)/g,
          `$1${cleanName}$2`
        );
        
        // AUTO-GENERATE INITIALS from name (Vietnamese-friendly)
        const initials = cleanName.split(' ')
          .filter(word => word.length > 0)
          .map(word => word.charAt(0))
          .join('')
          .toUpperCase();
        
        // Update navigation brand initials
        content = content.replace(
          /(<div className="text-2xl font-bold gradient-text mb-8">)[^<]+(<\/div>)/g,
          `$1${initials}$2`
        );
        
        // Update avatar initials
        content = content.replace(
          /(rounded-full flex items-center justify-center text-white text-4xl font-bold float-animation">\s*)[^<\s]+(\s*<\/div>)/g,
          `$1${initials}$2`
        );
        
        console.log(chalk.gray(`    👤 Name updated: ${cleanName}`));
        console.log(chalk.gray(`    🔤 Initials auto-generated: ${initials}`));
      }
    }

    // Update email in contact sections
    if (personalInfo.email && personalInfo.email.includes('@')) {
      // Update contact card email
      content = content.replace(
        /(href="mailto:)[^"]+(")/g,
        `$1${personalInfo.email}$2`
      );
      
      // Update email display text
      content = content.replace(
        /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/g,
        personalInfo.email
      );
      
      console.log(chalk.gray(`    📧 Email updated: ${personalInfo.email}`));
    }

    // AUTO-FORMAT PHONE DISPLAY TEXT
    if (personalInfo.phone) {
      // Clean and format phone number
      const cleanPhone = personalInfo.phone.replace(/[^\d+]/g, '');
      
      // Create display format based on phone pattern
      let displayPhone = personalInfo.phone;
      if (personalInfo.phone.includes('+84')) {
        // Vietnamese format: +84 XXX XXX XXX
        const digits = cleanPhone.replace('+84', '');
        if (digits.length >= 6) {
          displayPhone = `+84 ${digits.substring(0, 3)} ${digits.substring(3, 6)} ${digits.substring(6) || '***'}`;
        } else {
          displayPhone = `${personalInfo.phone}***`;
        }
      } else if (personalInfo.phone.startsWith('0')) {
        // Local format: 0XXX XXX XXX
        const digits = personalInfo.phone.replace(/\s/g, '');
        if (digits.length >= 7) {
          displayPhone = `${digits.substring(0, 4)} ${digits.substring(4, 7)} ${digits.substring(7)}`;
        }
      }
      
      // Update phone href
      content = content.replace(
        /(href="tel:)[^"]+(")/g,
        `$1${cleanPhone}$2`
      );
      
      // Update phone display text - more specific pattern
      content = content.replace(
        /(href="tel:[^"]+"\s+className="[^"]*">\s*)[^<]+(\s*<\/a>)/g,
        `$1${displayPhone}$2`
      );
      
      console.log(chalk.gray(`    � Phone updated: ${personalInfo.phone} → ${displayPhone}`));
    }

    // AUTO-UPDATE ADDRESS/LOCATION
    if (personalInfo.location) {
      // Simple direct replacement of location text in span near MapPin
      content = content.replace(
        /Ho Chi Minh City, Vietnam/g,
        personalInfo.location
      );
      
      // Also handle other common location formats
      content = content.replace(
        /(>\s*)([^<]*(?:Ho Chi Minh|Hanoi|Da Nang|Vietnam)[^<]*)(\s*<)/g,
        `$1${personalInfo.location}$3`
      );
      
      console.log(chalk.gray(`    📍 Location updated: ${personalInfo.location}`));
    }

    // AUTO-UPDATE BIRTH DATE
    if (personalInfo.birthDate) {
      // Update birth date text near Calendar icon - just show date without "Born:"
      content = content.replace(
        /(<Calendar size={16} \/>\s*<span>)Born:\s*([^<]+)(<\/span>)/g,
        `$1$2$3`
      );
      
      // Also update any other "Born:" patterns
      content = content.replace(
        /(<Calendar size={16} \/>\s*<span>)[^<]+(<\/span>)/g,
        `$1${personalInfo.birthDate}$2`
      );
      
      console.log(chalk.gray(`    🎂 Birth Date updated: ${personalInfo.birthDate}`));
    }

    // AUTO-UPDATE GITHUB LINK
    if (personalInfo.github) {
      // Update GitHub links in contact section and hero section
      content = content.replace(
        /(href=")[^"]*github[^"]*(")/gi,
        `$1${personalInfo.github}$2`
      );
      
      // Also update any hardcoded github links
      content = content.replace(
        /https:\/\/github\.com\/[a-zA-Z0-9_-]+/gi,
        personalInfo.github
      );
      
      console.log(chalk.gray(`    🔗 GitHub updated: ${personalInfo.github}`));
    }

    // AUTO-UPDATE LINKEDIN LINK
    if (personalInfo.linkedin) {
      // Ensure LinkedIn URL has proper format
      let linkedinUrl = personalInfo.linkedin;
      if (!linkedinUrl.startsWith('http')) {
        linkedinUrl = `https://${linkedinUrl}`;
      }
      
      // Update LinkedIn links in contact section
      content = content.replace(
        /(href=")[^"]*linkedin[^"]*(")/gi,
        `$1${linkedinUrl}$2`
      );
      
      console.log(chalk.gray(`    💼 LinkedIn updated: ${linkedinUrl}`));
    }

    return content;
  }

  updateSkills(content, skills) {
    if (!skills) return content;
    
    // Handle different skill formats
    let allSkills = [];
    
    if (Array.isArray(skills)) {
      allSkills = skills;
    } else if (typeof skills === 'object') {
      // Flatten object skills
      allSkills = Object.values(skills).flat().filter(skill => 
        skill && 
        typeof skill === 'string' && 
        skill.length > 1 &&
        !skill.includes('Project') &&
        !skill.includes('I am eager')
      );
    }

    // Remove duplicates and clean skills
    allSkills = [...new Set(allSkills)]
      .filter(skill => skill.length < 50) // Remove long descriptions
      .slice(0, 20); // Limit to 20 skills

    if (allSkills.length === 0) return content;

    // Create categorized skills based on common patterns
    const frontendSkills = allSkills.filter(skill => 
      /react|vue|angular|next|nuxt|svelte|html|css|tailwind|bootstrap|sass|typescript|javascript|redux/i.test(skill)
    ).slice(0, 8);
    
    const backendSkills = allSkills.filter(skill => 
      /node|express|nest|python|java|docker|mongodb|mysql|postgresql|graphql|git|kubernetes/i.test(skill)
    ).slice(0, 8);
    
    const otherSkills = allSkills.filter(skill => 
      !/react|vue|angular|next|node|express|nest|python|java|docker|mongodb|mysql|postgresql|redux|tailwind|bootstrap/i.test(skill)
    ).slice(0, 6);

    // Create skills object in the format that matches the existing structure
    const skillsObject = {
      frontend: frontendSkills.length > 0 ? frontendSkills : ['React', 'JavaScript', 'TypeScript'],
      backend: backendSkills.length > 0 ? backendSkills : ['Node.js', 'Express', 'MongoDB'],
      tools: otherSkills.length > 0 ? otherSkills : ['Git', 'Docker']
    };

    const skillsString = JSON.stringify(skillsObject, null, 2);
    
    // Replace skills data - match the existing object structure
    content = content.replace(
      /const\s+skills\s*=\s*\{[\s\S]*?\};/,
      `const skills = ${skillsString};`
    );

    return content;
  }

  updateExperience(content, experiences) {
    if (!Array.isArray(experiences)) return content;

    const formattedExperiences = experiences.map(exp => ({
      company: exp.company || 'Company',
      position: exp.position || 'Position',
      period: exp.period || '2022 - Present',
      description: exp.description || 'Working on various projects and technologies.',
      achievements: exp.achievements || []
    }));

    const expString = JSON.stringify(formattedExperiences, null, 2);
    
    content = content.replace(
      /const\s+experiences\s*=\s*\[[\s\S]*?\];/,
      `const experiences = ${expString};`
    );

    return content;
  }

  updateProjects(content, projects) {
    if (!Array.isArray(projects)) return content;

    const formattedProjects = projects.map(project => ({
      name: project.name || 'Project',
      description: project.description || 'A modern application built with cutting-edge technologies.',
      technologies: project.technologies || ['React', 'JavaScript'],
      github: project.github || 'https://github.com/yourusername/project',
      demo: project.demo || 'https://demo-link.com'
    }));

    const projString = JSON.stringify(formattedProjects, null, 2);
    
    content = content.replace(
      /const\s+projects\s*=\s*\[[\s\S]*?\];/,
      `const projects = ${projString};`
    );

    return content;
  }

  async createBackup() {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupPath = path.join(this.backupDir, `App-${timestamp}.jsx`);
    
    await fs.ensureDir(this.backupDir);
    
    if (await fs.pathExists(this.appJsxPath)) {
      await fs.copy(this.appJsxPath, backupPath);
      console.log(chalk.green(`📁 Backup created: ${path.relative(process.cwd(), backupPath)}`));
    }
  }

  async restoreFromBackup() {
    try {
      const backupFiles = await fs.readdir(this.backupDir);
      const latestBackup = backupFiles
        .filter(file => file.startsWith('App-') && file.endsWith('.jsx'))
        .sort()
        .pop();
      
      if (latestBackup) {
        const backupPath = path.join(this.backupDir, latestBackup);
        await fs.copy(backupPath, this.appJsxPath);
        console.log(chalk.yellow(`🔄 Restored from backup: ${latestBackup}`));
      }
    } catch (error) {
      console.error(chalk.red('❌ Failed to restore from backup:'), error.message);
    }
  }
}

module.exports = IntelligentSourceUpdater;
