#!/usr/bin/env node

const { Command } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const path = require('path');
const fs = require('fs-extra');

const ResumeParser = require('./resumeParser');
const IntelligentSourceUpdater = require('./intelligentUpdater');

const program = new Command();

program
  .name('portfolio-updater')
  .description('Automatically update portfolio from resume')
  .version('1.0.0');

program
  .command('update')
  .description('Update portfolio from resume file')
  .option('-f, --file <path>', 'Path to resume PDF file')
  .option('-p, --preview', 'Preview extracted data before updating')
  .option('-b, --backup', 'Create backup before updating (default: true)')
  .option('-y, --yes', 'Skip confirmation prompts')
  .action(async (options) => {
    try {
      console.log(chalk.bold.blue('\n🚀 PORTFOLIO RESUME UPDATER\n'));
      
      // Get resume file path
      let resumePath = options.file;
      
      if (!resumePath) {
        const { filePath } = await inquirer.prompt([
          {
            type: 'input',
            name: 'filePath',
            message: 'Enter path to your resume PDF file:',
            default: './Resume_NguyenThanhThang.pdf',
            validate: (input) => {
              if (!input) return 'Please enter a file path';
              if (!fs.existsSync(input)) return 'File does not exist';
              if (!input.toLowerCase().endsWith('.pdf')) return 'File must be a PDF';
              return true;
            }
          }
        ]);
        resumePath = filePath;
      }

      // Validate file exists
      if (!fs.existsSync(resumePath)) {
        console.error(chalk.red('❌ Resume file not found:'), resumePath);
        process.exit(1);
      }

      // Parse resume
      const parser = new ResumeParser();
      const resumeData = await parser.parsePDF(resumePath);

      // Preview data if requested
      if (options.preview) {
        parser.previewData(resumeData);
        
        const { continueUpdate } = await inquirer.prompt([
          {
            type: 'confirm',
            name: 'continueUpdate',
            message: 'Continue with updating the portfolio?',
            default: true
          }
        ]);

        if (!continueUpdate) {
          console.log(chalk.yellow('❌ Update cancelled by user'));
          process.exit(0);
        }
      }

      // Confirm update if not using -y flag
      if (!options.yes) {
        const { confirmUpdate } = await inquirer.prompt([
          {
            type: 'confirm',
            name: 'confirmUpdate',
            message: 'This will update your portfolio source code. Continue?',
            default: true
          }
        ]);

        if (!confirmUpdate) {
          console.log(chalk.yellow('❌ Update cancelled by user'));
          process.exit(0);
        }
      }

      // Create backup if requested (default: true)
      const updater = new IntelligentSourceUpdater();
      if (options.backup !== false) {
        await updater.createBackup();
      }

      // Update portfolio
      const parsed = { characteristics: {}, data: resumeData };
      await updater.updatePortfolio(parsed);

      console.log(chalk.bold.green('\n🎉 Portfolio updated successfully!'));
      console.log(chalk.blue('💡 Tip: Run `npm run dev` to see your changes'));
      
    } catch (error) {
      console.error(chalk.red('❌ Error:'), error.message);
      process.exit(1);
    }
  });

program
  .command('preview')
  .description('Preview extracted data from resume without updating')
  .option('-f, --file <path>', 'Path to resume PDF file')
  .action(async (options) => {
    try {
      console.log(chalk.bold.blue('\n📋 RESUME DATA PREVIEW\n'));
      
      let resumePath = options.file;
      
      if (!resumePath) {
        const { filePath } = await inquirer.prompt([
          {
            type: 'input',
            name: 'filePath',
            message: 'Enter path to your resume PDF file:',
            default: 'ex: ./Resume_YourName.pdf'
          }
        ]);
        resumePath = filePath;
      }

      if (!fs.existsSync(resumePath)) {
        console.error(chalk.red('❌ Resume file not found:'), resumePath);
        process.exit(1);
      }

      const parser = new ResumeParser();
      const resumeData = await parser.parsePDF(resumePath);
      parser.previewData(resumeData);
      
    } catch (error) {
      console.error(chalk.red('❌ Error:'), error.message);
      process.exit(1);
    }
  });

program
  .command('backup')
  .description('Create a backup of current portfolio')
  .action(async () => {
    try {
      const updater = new IntelligentSourceUpdater();
      await updater.createBackup();
      console.log(chalk.green('✅ Backup created successfully'));
    } catch (error) {
      console.error(chalk.red('❌ Error creating backup:'), error.message);
      process.exit(1);
    }
  });

program
  .command('init')
  .description('Initialize portfolio updater configuration')
  .action(async () => {
    console.log(chalk.bold.blue('\n⚙️  PORTFOLIO UPDATER SETUP\n'));
    
    const config = await inquirer.prompt([
      {
        type: 'input',
        name: 'defaultResumePath',
        message: 'Default resume file path:',
        default: './Resume_NguyenThanhThang.pdf'
      },
      {
        type: 'confirm',
        name: 'autoBackup',
        message: 'Create automatic backups?',
        default: true
      },
      {
        type: 'confirm',
        name: 'previewByDefault',
        message: 'Show preview by default?',
        default: true
      }
    ]);

    const configPath = path.join(__dirname, 'config.json');
    await fs.writeJSON(configPath, config, { spaces: 2 });
    
    console.log(chalk.green('✅ Configuration saved to'), configPath);
  });

// Add help examples
program.on('--help', () => {
  console.log('\nExamples:');
  console.log('  $ node scripts/updatePortfolio.js update');
  console.log('  $ node scripts/updatePortfolio.js update -f ./my-resume.pdf');
  console.log('  $ node scripts/updatePortfolio.js update -p -y');
  console.log('  $ node scripts/updatePortfolio.js preview');
  console.log('  $ node scripts/updatePortfolio.js backup');
  console.log('  $ node scripts/updatePortfolio.js init');
});

program.parse();

// If no command provided, show help
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
