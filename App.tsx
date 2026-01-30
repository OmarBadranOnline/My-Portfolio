
import React, { useState, useEffect, useRef } from 'react';
import { Background3D } from './components/Background3D';
import { AssistantOverlay } from './components/AssistantOverlay';
import { EXPERIENCES, SKILLS, LEADERSHIP_ROLES } from './constants';

const BootSequence = ({ onComplete }: { onComplete: () => void }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const messages = [
    "> INITIALIZING_ROOT_KERNEL_SUDO v5.0.4",
    "> LOCATING_ZEWAIL_CITY_NODE... FOUND",
    "> LOADING_CYBER_SENTINEL_INTERFACE... 100%",
    "> SECURITY_PROTOCOL: APPSEC_ACTIVE",
    "> AUTHENTICATING_ARCHITECT: OMAR_BADRAN",
    "> ACCESS_GRANTED. WELCOME_ROOT."
  ];

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < messages.length) {
        setLogs(prev => [...prev, messages[i]]);
        i++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 1200);
      }
    }, 450);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[500] bg-[#020202] flex items-center justify-center p-12 font-mono">
      <div className="max-w-md w-full space-y-3">
        {logs.map((log, idx) => (
          <div key={idx} className="text-[#00ff41] text-xs md:text-sm animate-in fade-in slide-in-from-left-2 duration-300">
            <span className="opacity-30 mr-3">[{new Date().toLocaleTimeString()}]</span> {log}
          </div>
        ))}
        <div className="w-full bg-[#00ff41]/5 h-[1px] mt-10 overflow-hidden">
          <div className="bg-[#00ff41] h-full transition-all duration-300" style={{ width: `${(logs.length / messages.length) * 100}%` }}></div>
        </div>
      </div>
    </div>
  );
};

const RevealOnScroll: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'active' : ''}`}>
      {children}
    </div>
  );
};

const App: React.FC = () => {
  const [isBooting, setIsBooting] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState('identity');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.4 }
    );

    document.querySelectorAll('section[id]').forEach(sec => observer.observe(sec));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  if (isBooting) return <BootSequence onComplete={() => setIsBooting(false)} />;

  return (
    <div className="relative min-h-screen text-[#00ff41] selection:bg-[#00ff41] selection:text-black">
      <Background3D scrollY={scrollY} />
      <AssistantOverlay activeSection={activeSection} />

      {/* FIXED HUD HUD */}
      <header className="fixed top-0 left-0 w-full z-[100] p-8 md:p-12 flex justify-between items-start pointer-events-none">
        <div className="pointer-events-auto space-y-1">
          <div className="text-3xl font-black italic tracking-tighter text-white flex items-center gap-2">
            OMAR_BADRAN <span className="text-[#00ff41] text-[10px] mono tracking-widest opacity-40 font-normal">/SUDO</span>
          </div>
          <div className="text-[9px] mono uppercase tracking-[0.5em] opacity-40">Status: AppSec & Network Specialist</div>
        </div>
        <nav className="pointer-events-auto flex flex-col items-end gap-3 text-[10px] font-bold uppercase tracking-[0.6em] text-white/40">
          <a href="#identity" className="hover:text-[#00ff41] transition-colors">01_ID</a>
          <a href="#arsenal" className="hover:text-[#00ff41] transition-colors">02_CORE</a>
          <a href="#deployment" className="hover:text-[#00ff41] transition-colors">03_LOGS</a>
          <a href="#leadership" className="hover:text-[#00ff41] transition-colors">04_MGMT</a>
          <a href="#uplink" className="hover:text-[#00ff41] transition-colors mt-6 py-1 border-b border-[#00ff41]/20">05_UPLINK</a>
        </nav>
      </header>

      <main className="relative z-10 px-8 md:px-24 lg:px-48 max-w-[1400px] mx-auto pb-40">

        {/* HERO SECTION */}
        <section id="identity" className="min-h-screen flex flex-col justify-center py-40">
          <div className="space-y-12">
            <RevealOnScroll>
              <div className="mono text-[11px] text-[#00ff41]/60 tracking-[1em] uppercase mb-4 animate-pulse">
                /Initializing_Identity
              </div>
              <h1 className="text-7xl md:text-[12rem] font-black italic tracking-tighter text-white leading-[0.85] uppercase">
                <span className="block glitch" data-text="SENTINEL">SENTINEL</span>
                <span className="block text-[#00ff41] ml-8 md:ml-20">APPSEC & NETWORKS</span>
              </h1>
            </RevealOnScroll>

            <RevealOnScroll>
              <div className="grid md:grid-cols-2 gap-20 items-end">
                <p className="text-xl md:text-4xl font-light leading-snug text-gray-400">
                  <span className="text-white">Omar Badran</span>. Bachelor of Science in Information Technology at <span className="text-white">University of Science and Technology, Zewail City</span>. Concentration in Networks, Security, and Governance.
                </p>
                <div className="flex flex-col gap-2 mono text-[10px] uppercase tracking-[0.4em] opacity-30 text-right">
                  <div>Location: Alexandria, Egypt</div>
                  <div>Focus: AppSec // Networks // Web</div>
                  <div>ID_Token: OMAR_BADRAN_SECURE</div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="arsenal" className="py-40 space-y-32">
          <RevealOnScroll>
            <div className="flex items-center gap-12 mb-20 opacity-20">
              <div className="mono text-[10px] uppercase tracking-[1em]">Core_Arsenal</div>
              <div className="flex-1 h-[1px] bg-[#00ff41]"></div>
            </div>
          </RevealOnScroll>

          <div className="grid lg:grid-cols-3 gap-px bg-[#00ff41]/10 border border-[#00ff41]/10">
            {SKILLS.map((s, i) => (
              <RevealOnScroll key={i}>
                <div className="p-12 bg-[#020202] hover:bg-[#00ff41]/5 transition-all group h-full">
                  <h3 className="mono text-xs font-bold text-[#00ff41]/60 uppercase tracking-widest mb-12">{s.category}</h3>
                  <div className="space-y-6">
                    {s.items.map(item => (
                      <div key={item} className="flex items-center gap-4 group-hover:translate-x-2 transition-transform cursor-crosshair">
                        <div className="w-1 h-1 bg-[#00ff41]/30"></div>
                        <span className="text-xl text-white font-light group-hover:text-[#00ff41] transition-colors">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="deployment" className="py-40 space-y-40">
          <RevealOnScroll>
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-[#00ff41]/10 pb-12">
              <h2 className="text-7xl font-black italic text-white uppercase tracking-tighter">Mission_Logs</h2>
              <div className="text-[10px] mono opacity-30 uppercase tracking-[1em] mb-3">Deployment_History</div>
            </div>
          </RevealOnScroll>

          <div className="space-y-48">
            {EXPERIENCES.map((exp, i) => (
              <RevealOnScroll key={exp.id}>
                <div className="grid lg:grid-cols-[1fr_2fr] gap-12 items-start relative group">
                  <div className="space-y-4 sticky top-40 floating-node">
                    <div className="text-[#00ff41] mono text-[10px] uppercase tracking-widest opacity-60">Status: {exp.period}</div>
                    <h3 className="text-4xl md:text-6xl font-black italic text-white uppercase tracking-tighter group-hover:text-[#00ff41] transition-colors">{exp.company}</h3>
                    <div className="text-xs mono uppercase tracking-[0.3em] opacity-40">{exp.role}</div>
                  </div>
                  <div className="bg-[#050505]/50 border border-[#00ff41]/10 p-12 space-y-8 backdrop-blur-sm relative group-hover:border-[#00ff41]/30 transition-all">
                    <ul className="space-y-6">
                      {exp.description.map((d, j) => (
                        <li key={j} className="text-xl text-gray-400 font-light leading-relaxed flex gap-5">
                          <span className="text-[#00ff41] opacity-30 mt-2 font-black">»</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                    <div className="absolute top-0 right-0 p-8 opacity-5 text-8xl font-black italic pointer-events-none">0{i + 1}</div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        {/* LEADERSHIP / VENTURES */}
        <section id="leadership" className="py-40 space-y-32">
          <RevealOnScroll>
            <div className="flex items-center gap-12 mb-20 opacity-20">
              <div className="mono text-[10px] uppercase tracking-[1em]">Venture_Architecture</div>
              <div className="flex-1 h-[1px] bg-[#00ff41]"></div>
            </div>
          </RevealOnScroll>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#00ff41]/10 border border-[#00ff41]/10">
            {LEADERSHIP_ROLES.map((role, i) => (
              <RevealOnScroll key={i}>
                <div className="p-12 bg-[#020202] hover:bg-white/5 transition-all group flex flex-col justify-between h-full min-h-[250px]">
                  <div className="space-y-3">
                    <div className="mono text-[9px] uppercase tracking-widest text-[#00ff41]/40">{role.role}</div>
                    <h4 className="text-2xl font-black text-white italic group-hover:text-[#00ff41] transition-colors uppercase tracking-tighter">
                      {role.organization}
                    </h4>
                  </div>
                  <div className="pt-12 text-[8px] mono opacity-10 uppercase tracking-widest group-hover:opacity-100 transition-opacity">
                    Subsystem_Auth_Required
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </section>

        {/* CONTACT / UPLINK */}
        <footer id="uplink" className="py-60 text-center space-y-32">
          <RevealOnScroll>
            <div className="space-y-12">
              <h2 className="text-[14vw] font-black italic text-white tracking-tighter leading-none opacity-5 uppercase select-none">UPLINK</h2>
              <div className="absolute left-1/2 -translate-x-1/2 -translate-y-[150%] space-y-16 w-full">
                <h3 className="text-5xl md:text-8xl font-black italic text-white tracking-tighter uppercase leading-tight">Initiate_Handshake</h3>
                <div className="flex flex-wrap justify-center gap-x-16 gap-y-10 mono text-xs font-bold uppercase tracking-[0.8em] text-[#00ff41]">
                  <a href="mailto:omar.badran.contact@gmail.com" className="hover:text-white transition-all border-b border-[#00ff41]/20 pb-4">Secure_Mail</a>
                  <a href="https://www.linkedin.com/in/omar-badran-202404212/" target="_blank" className="hover:text-white transition-all border-b border-[#00ff41]/20 pb-4">LinkedIn_Auth</a>
                  <a href="https://www.omar.badran.netlify.app" target="_blank" className="hover:text-white transition-all border-b border-[#00ff41]/20 pb-4">Root_Domain</a>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          <div className="pt-60 flex flex-col md:flex-row justify-between items-end gap-10 mono text-[8px] uppercase tracking-[0.4em] opacity-20">
            <div className="space-y-2 text-left">
              <div>Designed by SUDO // Omar Badran</div>
              <div>Zewail City Cyber Research Center</div>
            </div>
            <div className="text-right space-y-2">
              <div>All Data Encrypted // 2024</div>
              <div>Uplink Status: Stable // Latency: {Math.floor(Math.random() * 40) + 20}ms</div>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
};

export default App;
