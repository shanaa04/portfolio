import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, Terminal, Shield, Zap, ExternalLink } from "lucide-react";

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="min-h-screen w-full relative selection:bg-primary selection:text-primary-foreground">
      {/* Background grid */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      <Navigation />

      <main className="relative z-10">
        <Hero scrollY={y} opacity={opacity} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
}

function Navigation() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 mix-blend-difference px-6 py-6 flex justify-between items-center"
    >
      <div className="font-mono text-sm tracking-widest text-primary">S.S_//</div>
      <div className="hidden md:flex gap-8 font-mono text-xs tracking-wider uppercase">
        <a href="#about" className="hover:text-primary transition-colors">About</a>
        <a href="#skills" className="hover:text-primary transition-colors">Capabilities</a>
        <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
        <a href="#projects" className="hover:text-primary transition-colors">Systems</a>
        <a href="#contact" className="hover:text-primary transition-colors">Transmit</a>
      </div>
    </motion.nav>
  );
}

function Hero({ scrollY, opacity }: { scrollY: any, opacity: any }) {
  return (
    <section className="min-h-[100dvh] flex flex-col justify-center px-6 md:px-24 relative overflow-hidden">
      <motion.div style={{ y: scrollY, opacity }} className="absolute inset-0 z-0 flex items-center justify-center">
        <div className="w-[800px] h-[800px] border border-primary/10 rounded-full animate-spin-slow [animation-duration:50s]"></div>
        <div className="absolute w-[600px] h-[600px] border border-secondary/10 rounded-full animate-spin-slow [animation-duration:35s] [animation-direction:reverse]"></div>
      </motion.div>

      <div className="max-w-5xl z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <p className="font-mono text-primary mb-6 flex items-center gap-2">
            <Terminal size={16} />
            <span>SYS_INIT: IDENTITY_LOADED</span>
          </p>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-8xl lg:text-[10rem] font-bold leading-[0.9] tracking-tighter mb-6"
        >
          SHANA<br />SHAREEF.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-6 md:gap-12 md:items-center text-muted-foreground max-w-2xl"
        >
          <p className="text-xl md:text-2xl font-light">
            Cybersecurity & IoT Engineer. Securing boundaries between physical and digital spaces.
          </p>
          <div className="flex gap-4">
            <a href="https://github.com/shanaa04" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all hover:bg-primary/5">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/shana-shareef-487a6a314" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all hover:bg-primary/5">
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-6 md:left-24 font-mono text-xs text-muted-foreground flex items-center gap-4"
      >
        <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent"></div>
        <span className="uppercase tracking-widest rotate-90 origin-left translate-y-4">Scroll</span>
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-24">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <SectionHeader title="01. Identity" subtitle="Professional Summary" />
        </div>
        
        <div className="lg:col-span-8 text-lg md:text-xl font-light text-muted-foreground leading-relaxed">
          <p className="mb-6">
            Cybersecurity and IoT Engineering Graduate with specialized training in <span className="text-foreground font-medium">Blockchain Technology</span>. Proficient in the end-to-end development of security frameworks, including a capstone project focused on Biometric Integrity through Deepfake Voice and Face Detection.
          </p>
          <p className="mb-6">
            Technical competencies include <span className="text-foreground font-medium">Vulnerability Assessment, Cryptographic Principles, and Smart Contract foundations</span>. Proven ability to integrate AI/ML models for proactive threat detection.
          </p>
          <p>
            Seeking an entry-level position to apply a multidisciplinary approach to Information Security and Cloud/IoT device protection.
          </p>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skillCategories = [
    {
      title: "Core Languages",
      icon: <Terminal className="text-primary" size={24} />,
      skills: ["Python", "C", "C++", "SQL"]
    },
    {
      title: "Cybersecurity",
      icon: <Shield className="text-primary" size={24} />,
      skills: ["Vulnerability Assessment", "Penetration Testing", "Cryptographic Principles", "Blockchain"]
    },
    {
      title: "Tools & Frameworks",
      icon: <Zap className="text-primary" size={24} />,
      skills: ["OpenCV", "Librosa", "Arduino", "Git/GitHub", "Django"]
    },
    {
      title: "Web Technologies",
      icon: <ExternalLink className="text-primary" size={24} />,
      skills: ["HTML5", "CSS3", "JavaScript"]
    }
  ];

  return (
    <section id="skills" className="py-32 px-6 md:px-24 bg-card/30 border-y border-border">
      <div className="max-w-5xl mx-auto">
        <SectionHeader title="02. Capabilities" subtitle="Technical Architecture" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
          {skillCategories.map((category, i) => (
            <div key={i} className="p-8 border border-border bg-background hover:border-primary/50 transition-colors group">
              <div className="flex items-center gap-4 mb-6">
                {category.icon}
                <h3 className="font-mono uppercase tracking-wider text-sm">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, j) => (
                  <span key={j} className="px-4 py-2 text-sm border border-border/50 bg-card group-hover:border-primary/30 transition-colors text-muted-foreground group-hover:text-foreground">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-32 px-6 md:px-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeader title="03. Log" subtitle="Experience & Education" />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="font-mono text-primary mb-8 tracking-widest text-sm uppercase">/// Professional</h3>
            <div className="relative pl-8 border-l border-border space-y-12">
              <div className="relative">
                <div className="absolute w-3 h-3 bg-primary rounded-full -left-[1.35rem] top-2 shadow-[0_0_10px_rgba(0,255,255,0.5)]"></div>
                <h4 className="text-xl font-medium">Web Development Intern</h4>
                <p className="text-primary font-mono text-sm mt-1 mb-4">InternPe</p>
                <ul className="space-y-3 text-muted-foreground font-light text-sm md:text-base">
                  <li className="flex gap-3"><span className="text-primary">▹</span> Architected and deployed high-performance, responsive web interfaces using HTML5, CSS3, and JavaScript.</li>
                  <li className="flex gap-3"><span className="text-primary">▹</span> Engineered front-end solutions by identifying and resolving critical bugs, resulting in smoother navigation.</li>
                  <li className="flex gap-3"><span className="text-primary">▹</span> Partnered with cross-functional teams to refine UI/UX design principles for improved functionality.</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-mono text-primary mb-8 tracking-widest text-sm uppercase">/// Academic</h3>
            <div className="relative pl-8 border-l border-border space-y-12">
              <div className="relative">
                <div className="absolute w-2 h-2 bg-muted-foreground rounded-full -left-[1.3rem] top-2"></div>
                <h4 className="text-xl font-medium">Bachelor of Engineering</h4>
                <p className="text-primary font-mono text-sm mt-1 mb-2">CS & Engineering (IoT & Cybersecurity + Blockchain)</p>
                <p className="text-sm text-muted-foreground mb-1">Yenepoya Institute Of Technology</p>
                <p className="text-xs font-mono text-muted-foreground">2022–2026 | CGPA: 8.2</p>
              </div>

              <div className="relative">
                <div className="absolute w-2 h-2 bg-muted-foreground rounded-full -left-[1.3rem] top-2"></div>
                <h4 className="text-xl font-medium">Higher Secondary (PCMCS)</h4>
                <p className="text-sm text-muted-foreground mt-1 mb-1">CKG Memorial Higher Secondary School</p>
                <p className="text-xs font-mono text-muted-foreground">2020–2022 | 96.7%</p>
              </div>

              <div className="relative">
                <div className="absolute w-2 h-2 bg-muted-foreground rounded-full -left-[1.3rem] top-2"></div>
                <h4 className="text-xl font-medium">Secondary Education (SSLC)</h4>
                <p className="text-sm text-muted-foreground mt-1 mb-1">CKG Memorial Higher Secondary School</p>
                <p className="text-xs font-mono text-muted-foreground">2020 | 96%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "DeepFake Voice & Face Detection",
      type: "Capstone Project",
      description: "Developed a multimodal Deep Learning system using CNNs to detect synthetic media with 90% accuracy. Leveraged OpenCV and Librosa for real-time facial feature and acoustic anomaly extraction. Mitigated biometric spoofing by synchronizing audio-visual data.",
      tech: ["Deep Learning", "CNN", "OpenCV", "Librosa", "Python"]
    },
    {
      title: "IoT Smart Dustbin",
      type: "Hardware & Cloud Architecture",
      description: "Architected an Arduino-based IoT framework with ultrasonic sensors for automated level tracking. Implemented data integrity measures to secure communication between edge devices and cloud alerts. Conducted vulnerability assessments to optimize uptime.",
      tech: ["Arduino", "IoT", "Sensors", "Vulnerability Assessment"]
    },
    {
      title: "Image Recognition Model",
      type: "Machine Learning",
      description: "Engineered a CNN model in Python achieving 92% accuracy in multi-class object identification. Applied Data Augmentation to enhance model robustness against adversarial inputs and noise.",
      tech: ["Python", "CNN", "Data Augmentation", "AI/ML"]
    }
  ];

  return (
    <section id="projects" className="py-32 px-6 md:px-24">
      <div className="max-w-5xl mx-auto">
        <SectionHeader title="04. Systems" subtitle="Project Architecture" />

        <div className="mt-16 space-y-12">
          {projects.map((project, i) => (
            <div key={i} className="group relative border border-border bg-card/20 p-8 md:p-12 hover:border-primary transition-colors duration-500">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
                <div className="lg:w-2/3">
                  <p className="font-mono text-primary text-sm mb-2">{project.type}</p>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">{project.title}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <div className="lg:w-1/3">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t, j) => (
                      <span key={j} className="text-xs font-mono px-3 py-1 bg-primary/10 text-primary border border-primary/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-24 border-t border-border bg-card/50">
      <div className="max-w-5xl mx-auto text-center">
        <p className="font-mono text-primary mb-4 tracking-widest text-sm uppercase">05. Transmit</p>
        <h2 className="text-4xl md:text-6xl font-bold mb-8">Establish Connection.</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light mb-12">
          Currently seeking an entry-level position to apply a multidisciplinary approach to Information Security and Cloud/IoT device protection.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12">
          <a href="mailto:shanashareefem@gmail.com" className="flex items-center gap-3 hover:text-primary transition-colors group">
            <div className="w-12 h-12 rounded-full border border-border group-hover:border-primary flex items-center justify-center transition-colors">
              <Mail size={20} />
            </div>
            <span className="font-mono">shanashareefem@gmail.com</span>
          </a>
          
          <div className="flex items-center gap-3 text-muted-foreground">
            <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center">
              <MapPin size={20} />
            </div>
            <span className="font-mono">Calicut, Kerala, India</span>
          </div>

          <div className="flex items-center gap-3 text-muted-foreground">
            <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center">
              <Phone size={20} />
            </div>
            <span className="font-mono">+91 9061587269</span>
          </div>
        </div>

        <div className="mt-16 flex justify-center gap-6">
          <a href="https://github.com/shanaa04" target="_blank" rel="noreferrer" className="px-8 py-4 bg-primary text-primary-foreground font-mono text-sm font-bold tracking-widest uppercase hover:bg-primary/90 transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com/in/shana-shareef-487a6a314" target="_blank" rel="noreferrer" className="px-8 py-4 border border-primary text-primary font-mono text-sm font-bold tracking-widest uppercase hover:bg-primary/10 transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 text-center border-t border-border">
      <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
        &copy; {new Date().getFullYear()} Shana Shareef. // Connection Terminated.
      </p>
    </footer>
  );
}

function SectionHeader({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <div className="mb-12">
      <h2 className="font-mono text-primary tracking-widest text-sm mb-4 uppercase">{title}</h2>
      <h3 className="text-3xl md:text-5xl font-bold tracking-tight">{subtitle}</h3>
    </div>
  );
}
