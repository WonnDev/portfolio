// Portfolio app for Nguyen Thanh Thang

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold">Nguyen Thanh Thang</h1>
      <p className="mt-2 text-lg">Frontend / Fullstack Developer</p>
      <p className="text-sm mt-1">Go Vap, Ho Chi Minh City | thangnt1502@gmail.com</p>
      <p className="text-sm">GitHub: <a className="text-blue-500" href="https://github.com/thangnt1502">github.com/thangnt1502</a></p>
    </div>
  );
}

function About() {
  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">About Me</h2>
      <p>Nearly 4 years of experience in building scalable web apps using ReactJS, TypeScript, Redux, and Ant Design. Proficient with CI/CD, Docker, NestJS, and secure deployments in FinTech and Retail domains.</p>
    </div>
  );
}

function Projects() {
  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">Projects</h2>
      <ul className="list-disc ml-6">
        <li><strong>Social Media Platform</strong> – ReactJS, Firebase, NextJS – Real-time forum with SSR & reCAPTCHA</li>
        <li><strong>E-commerce Website</strong> – Flask, MongoDB – Responsive UI, product slides, admin dashboard</li>
        <li><strong>Document Management System</strong> – React, Redux – Role-based access, QR printing for bank</li>
      </ul>
    </div>
  );
}

function Experience() {
  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">Work Experience</h2>
      <ul className="list-disc ml-6">
        <li><strong>Tinh Van Software</strong> – Fund Credit Trading Platform (2024–Now)</li>
        <li><strong>Enterprise Operations System</strong> – Retail chain dashboard (2022–2024)</li>
        <li><strong>FFH Global</strong> – Document Management System (2020)</li>
        <li><strong>VNPT Binh Thuan</strong> – E-commerce platform (2019)</li>
      </ul>
    </div>
  );
}

function Contact() {
  return (
    <div className="p-10">
      <h2 className="text-2xl font-bold mb-4">Contact</h2>
      <p>Email: thangnt1502@gmail.com</p>
      <p>Phone: 092 200 6987</p>
      <p>GitHub: github.com/thangnt1502</p>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <nav className="bg-white shadow-md px-6 py-4 flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}
