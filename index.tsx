
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Cpu, 
  Globe, 
  Briefcase, 
  ChevronRight,
  Monitor,
  Layout,
  Zap,
  Layers,
  Sparkles,
  ArrowUpRight,
  Plus,
  Sun,
  Moon,
  Compass,
  Code2,
  Command,
  RotateCcw,
  Database,
  Cloud,
  Send,
  User,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValue, useInView } from 'framer-motion';

// --- Configuration & Your Actual Data ---

const PORTFOLIO_DATA = {
  name: "Damini Sanghwal",
  title: "Frontend Engineer",
  github: "https://github.com/Damini9",
  linkedin: "https://www.linkedin.com/in/damini-sanghwal-56a89422a/",
  email: "daminisanghwal72463@gmail.com",
  phone: "9816439534",
  location: "Delhi, India",
  photo: "/damini.jpg",
  bio: "Frontend Engineer with 3+ years of experience building AI-powered products — from VFX video generation platforms to enterprise SaaS and EdTech ecosystems. Specialized in React, Next.js, TypeScript, and high-performance, multi-tenant frontend architectures.",
  skills: {
    frontend: ["React JS", "Next JS", "TypeScript", "JavaScript", "Tailwind CSS", "Redux Toolkit", "Kendo UI", "Framer Motion", "GSAP"],
    backend: ["Node.js", "SQL Server", "Azure SQL", "REST APIs"],
    tools: ["Vite", "GitHub Actions", "Azure Cloud", "Jira", "VS Code", "Git", "Postman"]
  },
  experience: [
    {
      company: "Radiansys",
      link: "https://www.radiansys.com/",
      role: "Frontend Engineer",
      period: "08/2025 – Present",
      description: [
        "Contributing to Simpplr, the #1 AI-powered employee experience platform recognized as 3x Gartner Magic Quadrant Leader, serving 1000+ enterprise clients.",
        "Building the frontend UI and dashboard for an AI-powered VFX platform enabling video generation, editing workflows, and real-time preview experiences.",
        "Integrating AI-driven VFX features into the product UI — generation, upscaling, and visual effects — with responsive controls and seamless user flows.",
        "Developing multi-tenant SaaS applications using React, TypeScript, and modern frontend architecture patterns.",
        "Building scalable UI components for AI Intranet, AI Search, and internal communication tools used by Fortune 500 companies.",
        "Implementing performance optimizations and responsive designs that support millions of daily active users across global enterprises."
      ]
    },
    {
      company: "Quartica",
      link: "https://www.quartica.com/",
      role: "Frontend Engineer",
      period: "04/2025 – 07/2025",
      description: [
        "Worked on MARS (Medical Authoring & Regulatory Solution), a cloud-based SaaS platform automating regulatory compliance for life sciences and biopharma.",
        "Developed enterprise features using React, Kendo UI, and .NET Core for generating FDA-compliant medical documents 5x faster.",
        "Managed Azure SQL databases handling 50,000+ regulatory documents annually with 21 CFR Part 11 compliance and audit trails.",
        "Collaborated with cross-functional teams to improve delivery speed by 30% through Agile methodologies and TDD practices."
      ]
    },
    {
      company: "Convertedge Technologies",
      link: "https://convertedgetech.com/",
      role: "Frontend Engineer",
      period: "05/2024 – 03/2025",
      description: [
        "Architected and developed scalable EdTech platforms (Techademy/Profela) using Next.js, GraphQL, and headless CMS architecture.",
        "Built custom Learning Management System with real-time analytics, mobile-responsive design across web, Android, and iOS platforms.",
        "Integrated secure payment gateway (Razorpay) processing 1000+ monthly transactions with PCI DSS compliance.",
        "Enhanced user experience with GSAP animations and interactive UI, increasing session duration by 25% and student engagement metrics.",
        "Implemented AI-driven personalized content delivery and intelligent tutoring features for improved learning outcomes."
      ]
    },
    {
      company: "Digivriddhi Technologies",
      link: "https://dgv.in/",
      role: "Frontend Engineer",
      period: "10/2022 – 02/2024",
      description: [
        "Developed fintech solutions for India's first integrated dairy fintech platform serving 80 million dairy farmers across 5 states.",
        "Built Bovine Loan and eKYC Account Opening applications using React and Spring Boot with digital lending capabilities.",
        "Integrated end-to-end Aadhaar-based eKYC verification modules with biometric authentication, reducing onboarding time by 60%.",
        "Architected DGV portal with microservices architecture connecting dairy processors with financial institutions, driving 40% user satisfaction increase.",
        "Optimized REST API workflows handling 10,000+ daily transactions, achieving 30% improvement in user engagement and system reliability."
      ]
    }
  ],
  projects: [
    {
      title: "VFX AI Platform",
      description: "AI-native video intelligence platform for media, music, and sports — AI editing, reframing, and agents. Built frontend UI and dashboards for ViralCuts (auto aspect ratio, focus tracking, templates), dynamic timeline editing, and VideoGPT conversational editing. Integrated AI-driven features including auto-subtitles, generation controls, and real-time preview flows for creators and teams.",
      tags: ["React", "TypeScript", "AI Video", "VFX", "VideoGPT", "Dashboard"],
      link: "https://www.vfxai.com/",
      image: "/projects/vfxai.jpg"
    },
    {
      title: "Simpplr Employee Experience Platform",
      description: "Enterprise-grade AI-powered intranet platform recognized as 3x Gartner Magic Quadrant Leader. Built scalable React components for AI Search, AI Intranet, Internal Communications, and employee engagement tools serving Fortune 500 companies with millions of daily active users. Implemented multi-tenant architecture with role-based access control and real-time collaboration features across AI-assisted enterprise workflows.",
      tags: ["React", "TypeScript", "Multi-tenant", "AI Search", "AI Intranet", "Enterprise SaaS"],
      link: "https://www.simpplr.com/",
      image: "/projects/simpplr.jpg"
    },
    {
      title: "MARS - Medical Authoring & Regulatory Solution",
      description: "Cloud-based SaaS platform for life sciences and biopharma companies automating FDA-compliant document generation. Developed enterprise portal managing 50,000+ regulatory documents annually with 21 CFR Part 11 compliance, audit trails, and blinded/unblinded user profiles. Built using React, Kendo UI, and .NET Core with Azure SQL backend, enabling 5x faster document authoring and 60% external cost savings.",
      tags: ["React", "Kendo UI", ".NET Core", "Azure SQL", "Regulatory Compliance"],
      link: "https://www.quartica.com/",
      image: "/projects/quartica.jpg"
    },
    {
      title: "Techademy/Profela EdTech Platform",
      description: "Comprehensive Learning Management System with custom course builder, real-time analytics dashboard, and AI-driven personalized learning paths with intelligent tutoring. Built 15+ responsive pages using Next.js with headless CMS (Strapi/Contentful), GraphQL API integration, and secure payment gateway processing 1000+ monthly transactions. Implemented immersive UI with Framer Motion animations and mobile-first design supporting web, iOS, and Android platforms.",
      tags: ["Next.js", "GraphQL", "AI Learning", "Headless CMS", "Razorpay", "LMS"],
      link: "https://www.techademy.com/",
      image: "/projects/techademy.jpg"
    },
    {
      title: "DGV Dairy Fintech Platform",
      description: "India's first integrated dairy fintech marketplace serving 80 million farmers across 5 states. Developed React-based portal with microservices architecture connecting dairy processors (including Amul partnership) with financial institutions. Built DGV PAY for digital payments, DGV MONEY for loans/insurance, and DGV CONNECT marketplace. Implemented Aadhaar-based eKYC verification with biometric authentication, handling 10,000+ daily transactions and achieving 40% user satisfaction increase.",
      tags: ["React", "Microservices", "Fintech", "Spring Boot", "eKYC", "REST APIs"],
      link: "https://dgv.in/",
      image: "/projects/dgv.jpg"
    }
  ]
};

// --- Custom Hooks ---

// --- Design System Primitives ---

const Magnetic = ({ children, strength = 0.3 }: { children: React.ReactNode, strength?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * strength);
    y.set((clientY - centerY) * strength);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div ref={ref} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ x: springX, y: springY }} className="inline-block">
      {children}
    </motion.div>
  );
};

const TextScramble = ({ text, className }: { text: string, className?: string }) => {
  const [display, setDisplay] = useState(text);
  const chars = "!<>-_\\/[]{}—=+*^?#________";
  
  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      setDisplay(
        text.split("").map((char, i) => {
          if (char === " " || frame > i + 10) return char;
          return chars[Math.floor(Math.random() * chars.length)];
        }).join("")
      );
      frame++;
      if (frame > text.length + 20) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, [text]);

  return <span className={className}>{display}</span>;
};

// --- Modular Sections ---

const Navbar = ({ name, photo }: { name: string, photo?: string }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-24 z-[100] px-6 flex items-center">
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <div className="flex items-center gap-4">
          {photo ? (
            <img src={photo} alt={name} className="w-10 h-10 rounded-xl object-cover object-top shadow-xl ring-2 ring-zinc-200 dark:ring-white/10" />
          ) : (
            <div className="w-10 h-10 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-xl font-black flex items-center justify-center text-xl shadow-xl">
              {name?.[0] || 'D'}
            </div>
          )}
          <span className="font-black text-[10px] uppercase tracking-[0.4em] dark:text-white hidden sm:block">
            {name.split(' ')[0]} / SYSTEM
          </span>
        </div>
        <div className="flex gap-4 sm:gap-8">
          {['Projects', 'Experience'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400 hover:text-blue-500 transition-colors">
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ data }: { data: any }) => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 max-w-7xl mx-auto pt-24">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="lg:col-span-8 order-2 lg:order-1">
          <h1 className="text-[clamp(3rem,8vw,7rem)] font-black tracking-tighter leading-[0.85] mb-12 dark:text-white">
            <TextScramble text={data.name.split(' ')[0] + '.'} /><br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-600 dark:from-blue-500 dark:via-indigo-400 dark:to-violet-400 bg-clip-text text-transparent italic">Building scale.</span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-500 max-w-xl font-medium leading-relaxed">
            {data.bio}
          </p>
        </motion.div>
        
        <div className="lg:col-span-4 order-1 lg:order-2 flex justify-center lg:justify-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative w-56 sm:w-64 lg:w-full"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-zinc-200 dark:border-white/10 shadow-2xl relative group"
            >
              <img
                src={data.photo}
                alt={data.name}
                className="h-full w-full object-cover object-[center_20%] scale-105 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-black text-sm tracking-tight">{data.name}</p>
                <p className="text-white/70 text-[10px] font-bold uppercase tracking-[0.3em] mt-1">{data.title}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProjectGrid = ({ projects }: { projects: any[] }) => {
  return (
    <section id="projects" className="py-40 px-6 max-w-7xl mx-auto scroll-mt-24">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
        <div>
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-blue-600" />
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px]">Registry</span>
          </div>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white">Build History.</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {projects.map((project, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
            className="group relative bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 rounded-[3rem] flex flex-col justify-between hover:border-blue-500/50 transition-all overflow-hidden"
          >
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="relative block aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
              <span className="absolute top-6 left-6 text-[10px] font-black uppercase tracking-widest text-white px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20">0{i+1}</span>
              <span className="absolute top-6 right-6 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg"><ArrowUpRight size={20}/></span>
            </a>
            <div className="p-10 md:p-12 flex flex-col flex-1">
              <h3 className="text-3xl md:text-4xl font-black tracking-tighter mb-4 dark:text-white group-hover:text-blue-500 transition-colors">{project.title}</h3>
              <p className="text-zinc-500 text-lg leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-10">
                {project.tags.map((tag: string) => (
                  <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-zinc-400 bg-zinc-100 dark:bg-white/5 px-4 py-2 rounded-xl">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// --- Main App Controller ---

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const theme = localStorage.getItem('theme') || 'dark';
    setIsDarkMode(theme === 'dark');
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle('dark', newMode);
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen selection:bg-blue-500/30 transition-colors duration-500 bg-white dark:bg-[#050505]">
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-[201] origin-left" style={{ scaleX }} />
      <Navbar name={PORTFOLIO_DATA.name} photo={PORTFOLIO_DATA.photo} />
      
      <main>
        <Hero data={PORTFOLIO_DATA} />
        <ProjectGrid projects={PORTFOLIO_DATA.projects} />

        <section id="experience" className="py-40 bg-zinc-50 dark:bg-white/[0.02] border-y border-zinc-100 dark:border-white/5">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-32">
            <div>
              <h2 className="text-5xl font-black mb-20 dark:text-white flex items-center gap-6">
                <Briefcase className="text-blue-600" size={40} /> Timeline
              </h2>
              <div className="space-y-20">
                {PORTFOLIO_DATA.experience.map((exp: any, i: number) => (
                  <div key={i} className="group relative pl-12 border-l-2 border-zinc-200 dark:border-white/5">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-zinc-200 dark:bg-zinc-800 border-4 border-white dark:border-[#050505] group-hover:bg-blue-600 transition-colors" />
                    <div className="flex flex-col sm:flex-row justify-between mb-6">
                      <div>
                        <h4 className="text-2xl font-black dark:text-white">{exp.role}</h4>
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-blue-600 font-bold uppercase tracking-widest text-[10px] mt-1 hover:text-blue-500 transition-colors"
                        >
                          {exp.company}
                          <ExternalLink size={10} className="opacity-60" />
                        </a>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 mt-4 sm:mt-0">{exp.period}</span>
                    </div>
                    <ul className="space-y-4">
                      {exp.description.map((d: string, idx: number) => (
                        <li key={idx} className="text-zinc-500 text-lg flex gap-4">
                          <span className="text-blue-600 mt-1.5 shrink-0"><Zap size={14}/></span> {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-5xl font-black mb-20 dark:text-white flex items-center gap-6">
                <Cpu className="text-blue-600" size={40} /> Capabilities
              </h2>
              <div className="space-y-16">
                {Object.entries(PORTFOLIO_DATA.skills).map(([key, items]: [string, any], i) => (
                  <div key={key}>
                    <h5 className="text-[10px] font-black uppercase tracking-[0.5em] text-zinc-400 mb-8 flex items-center gap-4">
                      <span className="w-8 h-px bg-zinc-200 dark:bg-white/10" /> {key}
                    </h5>
                    <div className="flex flex-wrap gap-4">
                      {items.map((item: string) => (
                        <span key={item} className="px-8 py-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-white/5 rounded-3xl text-sm font-bold dark:text-zinc-200 hover:border-blue-500 transition-colors shadow-sm dark:shadow-none hover:-translate-y-1">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <ContactForm />
      </main>

      <footer className="py-32 px-6 text-center bg-zinc-50 dark:bg-white/[0.02] border-t border-zinc-100 dark:border-white/5">
        <div className="flex justify-center gap-8 items-center text-zinc-400 font-black text-[10px] uppercase tracking-[0.4em]">
           <a href={PORTFOLIO_DATA.github} target="_blank" className="hover:text-blue-500">Github</a>
           <div className="w-1 h-1 rounded-full bg-zinc-800" />
           <a href={PORTFOLIO_DATA.linkedin} target="_blank" className="hover:text-blue-500">Linkedin</a>
           <div className="w-1 h-1 rounded-full bg-zinc-800" />
           <span className="text-zinc-500">© 2026 {PORTFOLIO_DATA.name}</span>
        </div>
      </footer>

      <div className="fixed bottom-10 right-10 z-[200]">
        <Magnetic>
          <button onClick={toggleTheme} className="w-16 h-16 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-3xl border border-zinc-200 dark:border-white/10 rounded-[2rem] shadow-2xl hover:scale-105 transition-all flex items-center justify-center">
            {isDarkMode ? <Sun size={24} className="text-zinc-400"/> : <Moon size={24} className="text-zinc-600"/>}
          </button>
        </Magnetic>
      </div>
    </div>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    // Create mailto link
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n\n` +
      `Message:\n${formData.message}`
    );
    
    window.location.href = `mailto:${PORTFOLIO_DATA.email}?subject=${subject}&body=${body}`;
    
    // Reset form after a short delay
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-40 px-6 max-w-7xl mx-auto scroll-mt-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-blue-600" />
            <span className="text-blue-600 font-black uppercase tracking-[0.4em] text-[10px]">Get In Touch</span>
            <div className="h-px w-12 bg-blue-600" />
          </div>
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter dark:text-white mb-6">Let's Connect.</h2>
          <p className="text-zinc-500 text-xl max-w-xl mx-auto">
            Have a project in mind or want to discuss opportunities? Send me a message!
          </p>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-white dark:bg-zinc-900/50 border border-zinc-200 dark:border-white/5 rounded-[3rem] p-12 shadow-xl"
        >
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label htmlFor="name" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-4">
                  Your Name *
                </label>
                <div className="relative">
                  <User size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-zinc-50 dark:bg-black/50 border border-zinc-200 dark:border-white/5 rounded-2xl pl-14 pr-6 py-5 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition-all"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-4">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-zinc-50 dark:bg-black/50 border border-zinc-200 dark:border-white/5 rounded-2xl pl-14 pr-6 py-5 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-4">
                Phone Number
              </label>
              <div className="relative">
                <Phone size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-zinc-50 dark:bg-black/50 border border-zinc-200 dark:border-white/5 rounded-2xl pl-14 pr-6 py-5 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition-all"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-4">
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className="w-full bg-zinc-50 dark:bg-black/50 border border-zinc-200 dark:border-white/5 rounded-2xl px-6 py-5 text-sm outline-none focus:ring-2 focus:ring-blue-500 dark:text-white transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>

            <Magnetic>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full px-6 py-6 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {status === 'sending' && 'Sending...'}
                {status === 'success' && '✓ Message Sent!'}
                {status === 'idle' && (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
                {status === 'error' && 'Try Again'}
              </button>
            </Magnetic>

            {status === 'success' && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-green-600 dark:text-green-400 text-sm font-bold"
              >
                Your email client should open. If not, please email me directly at {PORTFOLIO_DATA.email}
              </motion.p>
            )}
          </div>
        </motion.form>

        <div className="mt-20 flex justify-center gap-8">
          <Magnetic>
            <a
              href={`mailto:${PORTFOLIO_DATA.email}`}
              className="flex items-center gap-3 px-8 py-4 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl hover:border-blue-500 transition-colors group"
            >
              <Mail size={20} className="text-zinc-400 group-hover:text-blue-500 transition-colors" />
              <span className="text-sm font-bold dark:text-zinc-200">Email Me</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={PORTFOLIO_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 rounded-2xl hover:border-blue-500 transition-colors group"
            >
              <Linkedin size={20} className="text-zinc-400 group-hover:text-blue-500 transition-colors" />
              <span className="text-sm font-bold dark:text-zinc-200">LinkedIn</span>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
