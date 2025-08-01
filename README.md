# 🚀 Portfolio - Nguyen Thanh Thang

Modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## ✨ Features

- 🎨 **Modern Design**: Clean, professional UI with smooth animations
- 📱 **Fully Responsive**: Optimized for all devices and screen sizes
- ⚡ **Fast Performance**: Built with Vite for lightning-fast development and builds
- 🎭 **Interactive**: Smooth animations powered by Framer Motion
- 🔄 **Auto-Update**: Resume parsing system to keep portfolio updated

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite 6
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Tools**: PDF parsing, File system utilities

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📄 Resume Update System

Keep your portfolio synchronized with your latest resume:

```bash
# Preview what will be updated (recommended)
npm run preview-resume

# Update portfolio with new resume
npm run update-resume

# Create manual backup
npm run backup-portfolio

# Initialize updater system
npm run init-updater
```

## 📁 Project Structure

```
src/
├── App.jsx           # Main portfolio component
├── main.jsx          # React entry point
└── index.css         # Global styles

scripts/
├── updatePortfolio.js    # Main updater CLI
├── resumeParser.js       # PDF parsing logic
└── intelligentUpdater.js # Portfolio update logic

public/               # Static assets
backups/             # Auto-generated backups
```

## 🎯 Sections

- **Hero**: Introduction and call-to-action
- **About**: Personal information and skills
- **Experience**: Work history and achievements  
- **Projects**: Portfolio projects with tech stack
- **Contact**: Contact information and social links

## 📝 Usage

1. Place your resume PDF in the project root
2. Run `npm run preview-resume` to see what will be updated
3. Run `npm run update-resume` to apply changes
4. Your portfolio will be automatically updated with the latest information

## 🔧 Customization

- Edit `src/App.jsx` to modify content and layout
- Update `tailwind.config.js` for custom styling
- Modify `scripts/resumeParser.js` for custom parsing logic

## 📞 Contact

- **Email**: [Your Email]
- **LinkedIn**: [Your LinkedIn]
- **GitHub**: [Your GitHub]

---

Built with ❤️ using modern web technologies
