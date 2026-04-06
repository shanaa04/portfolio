import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin, Phone, Shield, Terminal, Zap } from "lucide-react";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay },
});

export default function Portfolio() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-background text-foreground flex flex-col font-sans selection:bg-primary/30">
      {/* Top bar */}
      <motion.header
        {...fade(0)}
        className="shrink-0 flex items-center justify-between px-6 py-3 border-b border-border"
      >
        <span className="font-mono text-xs text-primary tracking-widest uppercase">S.S // Portfolio</span>
        <div className="flex items-center gap-5 font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
          <a href="mailto:shanashareefem@gmail.com" className="flex items-center gap-1 hover:text-primary transition-colors"><Mail size={10} /> shanashareefem@gmail.com</a>
          <span className="flex items-center gap-1"><Phone size={10} /> +91 9061587269</span>
          <span className="flex items-center gap-1"><MapPin size={10} /> Calicut, Kerala</span>
          <a href="https://github.com/shanaa04" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors"><Github size={10} /> shanaa04</a>
          <a href="https://linkedin.com/in/shana-shareef-487a6a314" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors"><Linkedin size={10} /> shana-shareef</a>
        </div>
      </motion.header>

      {/* Main grid */}
      <div className="flex-1 grid grid-cols-[280px_1fr_1fr] min-h-0">

        {/* Left column */}
        <motion.aside {...fade(0.1)} className="flex flex-col gap-0 border-r border-border overflow-hidden">
          {/* Name block */}
          <div className="p-5 border-b border-border">
            <p className="font-mono text-[9px] text-primary tracking-widest uppercase mb-2">Identity</p>
            <h1 className="text-3xl font-bold leading-none tracking-tighter">SHANA<br />SHAREEF</h1>
            <p className="mt-2 text-[11px] text-muted-foreground leading-snug">
              Cybersecurity & IoT Engineer · Blockchain · AI/ML
            </p>
          </div>

          {/* Skills */}
          <div className="p-5 border-b border-border flex-1">
            <p className="font-mono text-[9px] text-primary tracking-widest uppercase mb-3 flex items-center gap-1">
              <Terminal size={9} /> Capabilities
            </p>
            <SkillGroup label="Languages" skills={["Python", "C", "C++", "SQL"]} />
            <SkillGroup label="Cybersecurity" skills={["Vulnerability Assessment", "Penetration Testing", "Cryptographic Principles", "Blockchain"]} />
            <SkillGroup label="Specialized Tools" skills={["OpenCV", "Librosa", "Arduino", "Git/GitHub"]} />
            <SkillGroup label="Web Dev" skills={["HTML5", "CSS3", "JavaScript", "Django"]} />
          </div>

          {/* Education */}
          <div className="p-5">
            <p className="font-mono text-[9px] text-primary tracking-widest uppercase mb-3">Education</p>
            <EduItem
              degree="B.E. — CS & IoT & Cybersecurity + Blockchain"
              school="Yenepoya Institute Of Technology"
              year="2022–2026"
              grade="CGPA 8.2"
            />
            <EduItem
              degree="Higher Secondary (PCMCS)"
              school="CKG Memorial HSS"
              year="2020–2022"
              grade="96.7%"
            />
            <EduItem
              degree="Secondary (SSLC)"
              school="CKG Memorial HSS"
              year="2020"
              grade="96%"
            />
          </div>
        </motion.aside>

        {/* Center column — About + Experience */}
        <motion.section {...fade(0.2)} className="flex flex-col border-r border-border overflow-hidden">
          {/* About */}
          <div className="p-5 border-b border-border">
            <p className="font-mono text-[9px] text-primary tracking-widest uppercase mb-3 flex items-center gap-1">
              <Shield size={9} /> Professional Summary
            </p>
            <p className="text-[12px] text-muted-foreground leading-relaxed">
              Cybersecurity and IoT Engineering Graduate with specialized training in{" "}
              <span className="text-foreground font-medium">Blockchain Technology</span>. Proficient in end-to-end
              development of security frameworks, including a capstone project on Biometric Integrity through{" "}
              <span className="text-foreground font-medium">Deepfake Voice and Face Detection</span>. Technical
              competencies include Vulnerability Assessment, Cryptographic Principles, and Smart Contract foundations.
              Proven ability to integrate{" "}
              <span className="text-foreground font-medium">AI/ML models for proactive threat detection</span>. Seeking
              an entry-level role in Information Security and Cloud/IoT device protection.
            </p>
          </div>

          {/* Experience */}
          <div className="p-5 flex-1">
            <p className="font-mono text-[9px] text-primary tracking-widest uppercase mb-4 flex items-center gap-1">
              <Zap size={9} /> Experience
            </p>

            <div className="relative pl-4 border-l border-border">
              <div className="absolute w-2 h-2 bg-primary rounded-full -left-[5px] top-1 shadow-[0_0_8px_rgba(0,255,255,0.6)]" />
              <p className="font-semibold text-[13px]">Web Development Intern</p>
              <p className="font-mono text-[10px] text-primary mb-2">InternPe</p>
              <ul className="space-y-1.5 text-[11px] text-muted-foreground">
                <li className="flex gap-2"><span className="text-primary shrink-0">▹</span>Architected and deployed high-performance, responsive web interfaces using HTML5, CSS3, and JavaScript, ensuring cross-browser compatibility.</li>
                <li className="flex gap-2"><span className="text-primary shrink-0">▹</span>Engineered front-end solutions by identifying and resolving critical bugs, resulting in smoother user navigation and enhanced site performance.</li>
                <li className="flex gap-2"><span className="text-primary shrink-0">▹</span>Partnered with cross-functional teams to refine UI/UX design principles, directly contributing to more intuitive user journeys and improved functionality.</li>
              </ul>
            </div>
          </div>

          {/* Contact footer in center */}
          <div className="p-5 border-t border-border">
            <p className="font-mono text-[9px] text-primary tracking-widest uppercase mb-3">Connect</p>
            <div className="flex gap-3">
              <a href="https://github.com/shanaa04" target="_blank" rel="noreferrer"
                className="px-4 py-1.5 bg-primary text-primary-foreground font-mono text-[10px] font-bold tracking-widest uppercase hover:bg-primary/80 transition-colors flex items-center gap-1.5">
                <Github size={10} /> GitHub
              </a>
              <a href="https://linkedin.com/in/shana-shareef-487a6a314" target="_blank" rel="noreferrer"
                className="px-4 py-1.5 border border-primary text-primary font-mono text-[10px] font-bold tracking-widest uppercase hover:bg-primary/10 transition-colors flex items-center gap-1.5">
                <Linkedin size={10} /> LinkedIn
              </a>
              <a href="mailto:shanashareefem@gmail.com"
                className="px-4 py-1.5 border border-border text-muted-foreground font-mono text-[10px] tracking-widest uppercase hover:border-primary hover:text-primary transition-colors flex items-center gap-1.5">
                <Mail size={10} /> Email
              </a>
            </div>
          </div>
        </motion.section>

        {/* Right column — Projects */}
        <motion.section {...fade(0.3)} className="flex flex-col overflow-hidden">
          <div className="p-5 border-b border-border">
            <p className="font-mono text-[9px] text-primary tracking-widest uppercase flex items-center gap-1">
              <Terminal size={9} /> Projects
            </p>
          </div>

          <div className="flex-1 overflow-auto p-5 space-y-4">
            <ProjectCard
              num="01"
              type="Capstone · Deep Learning"
              title="DeepFake Voice & Face Detection"
              bullets={[
                "Developed a multimodal Deep Learning system using CNNs to detect synthetic media with 90% accuracy.",
                "Leveraged OpenCV and Librosa for real-time facial feature and acoustic anomaly extraction.",
                "Mitigated biometric spoofing by synchronizing audio-visual data for improved detection reliability.",
              ]}
              tech={["Deep Learning", "CNN", "OpenCV", "Librosa", "Python"]}
            />
            <ProjectCard
              num="02"
              type="Machine Learning"
              title="Image Recognition Model"
              bullets={[
                "Engineered a CNN model in Python achieving 92% accuracy in multi-class object identification.",
                "Applied Data Augmentation to enhance model robustness against adversarial inputs and noise.",
              ]}
              tech={["Python", "CNN", "Data Augmentation", "AI/ML"]}
            />
            <ProjectCard
              num="03"
              type="Hardware & Cloud Architecture"
              title="IoT Smart Dustbin"
              bullets={[
                "Architected an Arduino-based IoT framework with ultrasonic sensors for automated level tracking.",
                "Implemented data integrity measures to secure communication between edge devices and cloud alerts.",
                "Conducted vulnerability assessments on hardware to optimize uptime and prevent unauthorized access.",
              ]}
              tech={["Arduino", "IoT", "Sensors", "Vulnerability Assessment"]}
            />
          </div>

          {/* Footer tag */}
          <div className="shrink-0 px-5 py-3 border-t border-border">
            <p className="font-mono text-[9px] text-muted-foreground tracking-widest">
              &copy; {new Date().getFullYear()} Shana Shareef // Connection Established
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

function SkillGroup({ label, skills }: { label: string; skills: string[] }) {
  return (
    <div className="mb-3">
      <p className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider mb-1.5">{label}</p>
      <div className="flex flex-wrap gap-1">
        {skills.map((s) => (
          <span key={s} className="text-[10px] px-2 py-0.5 border border-border/60 text-muted-foreground bg-card/40 hover:border-primary/50 hover:text-foreground transition-colors">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function EduItem({ degree, school, year, grade }: { degree: string; school: string; year: string; grade: string }) {
  return (
    <div className="mb-3 pl-3 border-l border-border">
      <p className="text-[11px] font-medium leading-snug">{degree}</p>
      <p className="text-[10px] text-muted-foreground">{school}</p>
      <p className="font-mono text-[9px] text-primary">{year} · {grade}</p>
    </div>
  );
}

function ProjectCard({
  num, type, title, bullets, tech,
}: {
  num: string; type: string; title: string; bullets: string[]; tech: string[];
}) {
  return (
    <div className="border border-border bg-card/20 p-4 hover:border-primary/50 transition-colors group">
      <div className="flex items-start justify-between mb-1">
        <span className="font-mono text-[9px] text-muted-foreground">{num}</span>
        <span className="font-mono text-[9px] text-primary">{type}</span>
      </div>
      <h3 className="text-[13px] font-bold mb-2">{title}</h3>
      <ul className="space-y-1 mb-3">
        {bullets.map((b, i) => (
          <li key={i} className="flex gap-2 text-[10px] text-muted-foreground">
            <span className="text-primary shrink-0">▹</span>{b}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1">
        {tech.map((t) => (
          <span key={t} className="text-[9px] font-mono px-2 py-0.5 bg-primary/10 text-primary border border-primary/20">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
