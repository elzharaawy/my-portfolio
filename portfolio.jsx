import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home","Services","About","Projects","Achievements","Testimonials","Contact"];

const SERVICES = [
  { icon: "🛡️", title: "Web Security", desc: "Multi-layer security architecture protecting web applications from injection, XSS, and zero-day vulnerabilities." },
  { icon: "🗄️", title: "Database Security", desc: "Encrypting and hardening databases against unauthorized access, SQL injection, and data exfiltration attacks." },
  { icon: "🔍", title: "Threat Detection", desc: "Real-time threat intelligence and behavioral analytics to identify and neutralize advanced persistent threats." },
  { icon: "🌐", title: "Network Security", desc: "End-to-end network monitoring, firewall management, and intrusion prevention system deployment." },
  { icon: "🔑", title: "Penetration Testing", desc: "Ethical hacking assessments to discover exploitable vulnerabilities before malicious actors do." },
  { icon: "☁️", title: "Cloud Security", desc: "Securing cloud infrastructure on AWS, Azure, and GCP with zero-trust architecture principles." },
];

const SKILLS = [
  { name: "Penetration Testing", pct: 95 },
  { name: "Network Security", pct: 90 },
  { name: "Incident Response", pct: 88 },
  { name: "Malware Analysis", pct: 85 },
  { name: "Cloud Security", pct: 82 },
  { name: "SIEM / SOC Operations", pct: 92 },
];

const PROJECTS = [
  { title: "Enterprise SOC Dashboard", tag: "Blue Team", desc: "Built a real-time Security Operations Center dashboard integrating 12 threat feeds with automated triage workflows.", year: "2024" },
  { title: "Medical Template Web Security", tag: "Web Security", desc: "Hardened a healthcare web platform against OWASP Top 10, achieving zero critical vulnerabilities in third-party audit.", year: "2023" },
  { title: "Travel Agency Threat Shield", tag: "Network", desc: "Deployed IDS/IPS infrastructure and encrypted all customer PII in transit and at rest for a multi-branch network.", year: "2023" },
  { title: "Automotive Cyber Shield", tag: "IoT Security", desc: "Secured CAN bus communications and onboard diagnostics in connected vehicles against remote exploitation.", year: "2022" },
];

const ACHIEVEMENTS = [
  { year: "2023", title: "Best Cyber Security Award", org: "Global Cyber Summit 2023", desc: "Recognized for developing an Advanced Threat Protection system protecting 50,000+ endpoints." },
  { year: "2022", title: "Tech Breakthrough Award", org: "Tech Innovation Forum", desc: "Honored for pioneering AI-driven anomaly detection reducing false positives by 70%." },
  { year: "2021", title: "Cyber Security Excellence", org: "MENA Security Conference", desc: "Awarded for contributions to regional cybersecurity awareness and enterprise defense frameworks." },
];

const TESTIMONIALS = [
  { name: "Sarah Chen", role: "CTO, FinSecure Ltd", text: "Abdirahman transformed our security posture completely. His penetration tests uncovered 23 critical vulnerabilities our internal team had missed. Exceptional expertise.", rating: 5 },
  { name: "Marcus Weber", role: "IT Director, MedCare Group", text: "Working with Abdirahman on our HIPAA compliance project was outstanding. He delivered thorough documentation and hardened our systems beyond expectations.", rating: 5 },
  { name: "Layla Hassan", role: "CEO, CloudFirst Agency", text: "Our cloud migration was secured from day one. Abdirahman's zero-trust architecture recommendation has saved us from multiple attempted breaches since deployment.", rating: 5 },
];

const CERTS = ["CompTIA Security+", "CEH – Certified Ethical Hacker", "CISSP", "AWS Security Specialty", "OSCP"];

export default function Portfolio() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [skillsVisible, setSkillsVisible] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const skillsRef = useRef(null);
  const canvasRef = useRef(null);

  const titles = ["Cybersecurity Analyst", "Penetration Tester", "Threat Hunter", "Security Architect"];
  const titleRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    let timeout;
    function typeStep() {
      const current = titles[titleRef.current];
      if (!deletingRef.current) {
        setTyped(current.slice(0, charRef.current + 1));
        charRef.current++;
        if (charRef.current === current.length) {
          deletingRef.current = true;
          timeout = setTimeout(typeStep, 1800);
          return;
        }
      } else {
        setTyped(current.slice(0, charRef.current - 1));
        charRef.current--;
        if (charRef.current === 0) {
          deletingRef.current = false;
          titleRef.current = (titleRef.current + 1) % titles.length;
        }
      }
      timeout = setTimeout(typeStep, deletingRef.current ? 60 : 90);
    }
    timeout = setTimeout(typeStep, 400);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setShowCursor(c => !c), 530);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSkillsVisible(true); }, { threshold: 0.2 });
    if (skillsRef.current) observer.observe(skillsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.5,
    }));
    let raf;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0,245,255,0.5)";
        ctx.fill();
      });
      particles.forEach((a, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,245,255,${0.12 * (1 - d / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      raf = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActive(id); setMenuOpen(false);
  }

  const styles = {
    root: { fontFamily: "'Inter', sans-serif", background: "#050A0F", color: "#E8F4F8", minHeight: "100vh", overflowX: "hidden" },
    nav: { position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(5,10,15,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(0,245,255,0.1)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 5%", height: 64 },
    logo: { fontFamily: "'Orbitron', monospace", fontSize: 20, color: "#00F5FF", fontWeight: 700, letterSpacing: 2, cursor: "pointer" },
    navLinks: { display: "flex", gap: 32, listStyle: "none", margin: 0, padding: 0 },
    navLink: (a, id) => ({ cursor: "pointer", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: a === id ? "#00F5FF" : "#9BB5BF", borderBottom: a === id ? "1px solid #00F5FF" : "1px solid transparent", paddingBottom: 2, transition: "color 0.2s" }),
    hero: { position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", padding: "80px 5% 40px" },
    canvas: { position: "absolute", inset: 0, width: "100%", height: "100%" },
    heroContent: { position: "relative", zIndex: 2, maxWidth: 680 },
    eyebrow: { fontFamily: "'Orbitron', monospace", fontSize: 11, letterSpacing: 4, color: "#00FF41", textTransform: "uppercase", marginBottom: 16 },
    h1: { fontFamily: "'Orbitron', monospace", fontSize: "clamp(32px, 5vw, 60px)", lineHeight: 1.1, fontWeight: 700, margin: "0 0 8px", color: "#E8F4F8" },
    cyan: { color: "#00F5FF" },
    typingLine: { fontSize: "clamp(18px, 2.5vw, 28px)", fontFamily: "'Orbitron', monospace", color: "#00FF41", marginBottom: 24, minHeight: 40 },
    heroBio: { fontSize: 16, lineHeight: 1.8, color: "#9BB5BF", maxWidth: 540, marginBottom: 40 },
    btnRow: { display: "flex", gap: 16, flexWrap: "wrap" },
    btnPrimary: { background: "#00F5FF", color: "#050A0F", border: "none", padding: "12px 28px", fontFamily: "'Orbitron', monospace", fontSize: 12, letterSpacing: 2, cursor: "pointer", fontWeight: 700, textTransform: "uppercase" },
    btnOutline: { background: "transparent", color: "#00F5FF", border: "1px solid #00F5FF", padding: "12px 28px", fontFamily: "'Orbitron', monospace", fontSize: 12, letterSpacing: 2, cursor: "pointer", fontWeight: 600, textTransform: "uppercase" },
    section: { padding: "100px 5%" },
    sectionAlt: { padding: "100px 5%", background: "#0D1B2A" },
    sectionLabel: { fontFamily: "'Orbitron', monospace", fontSize: 11, letterSpacing: 4, color: "#00F5FF", textTransform: "uppercase", marginBottom: 12 },
    h2: { fontFamily: "'Orbitron', monospace", fontSize: "clamp(24px, 3.5vw, 42px)", fontWeight: 700, margin: "0 0 16px", color: "#E8F4F8" },
    accent: { color: "#00FF41" },
    divider: { width: 48, height: 2, background: "#00F5FF", margin: "0 0 48px" },
    grid2: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 },
    grid3: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 },
    card: { background: "#0D1B2A", border: "1px solid rgba(0,245,255,0.15)", padding: "28px 24px", transition: "border-color 0.25s, transform 0.25s" },
    cardIcon: { fontSize: 28, marginBottom: 16 },
    cardTitle: { fontFamily: "'Orbitron', monospace", fontSize: 14, fontWeight: 700, color: "#00F5FF", marginBottom: 10, letterSpacing: 1 },
    cardDesc: { fontSize: 13.5, lineHeight: 1.7, color: "#9BB5BF" },
    aboutGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" },
    aboutText: { fontSize: 15, lineHeight: 1.9, color: "#9BB5BF" },
    skillRow: { marginBottom: 20 },
    skillLabel: { display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13, color: "#E8F4F8", fontFamily: "'Orbitron', monospace", letterSpacing: 1 },
    skillTrack: { height: 4, background: "rgba(0,245,255,0.1)", position: "relative" },
    skillFill: (pct, vis) => ({ position: "absolute", left: 0, top: 0, height: "100%", background: "linear-gradient(90deg,#00F5FF,#00FF41)", width: vis ? `${pct}%` : "0%", transition: "width 1.2s ease" }),
    certBadge: { display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,245,255,0.07)", border: "1px solid rgba(0,245,255,0.2)", padding: "8px 14px", margin: "6px", fontSize: 12, color: "#00F5FF", fontFamily: "'Orbitron', monospace", letterSpacing: 0.5 },
    projGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28 },
    projCard: { background: "#050A0F", border: "1px solid rgba(0,245,255,0.12)", padding: "28px 24px", position: "relative" },
    projTag: { fontSize: 10, fontFamily: "'Orbitron', monospace", letterSpacing: 2, color: "#00FF41", textTransform: "uppercase", marginBottom: 12 },
    projYear: { position: "absolute", top: 24, right: 24, fontFamily: "'Orbitron', monospace", fontSize: 11, color: "rgba(0,245,255,0.4)" },
    projTitle: { fontFamily: "'Orbitron', monospace", fontSize: 14, fontWeight: 700, color: "#E8F4F8", marginBottom: 12, lineHeight: 1.4 },
    timeline: { position: "relative", paddingLeft: 32 },
    timelineLine: { position: "absolute", left: 8, top: 8, bottom: 8, width: 1, background: "rgba(0,245,255,0.2)" },
    timelineItem: { position: "relative", marginBottom: 48 },
    timelineDot: { position: "absolute", left: -28, top: 4, width: 12, height: 12, background: "#00F5FF", borderRadius: "50%", boxShadow: "0 0 12px #00F5FF" },
    timelineYear: { fontFamily: "'Orbitron', monospace", fontSize: 11, color: "#00F5FF", letterSpacing: 2, marginBottom: 8 },
    timelineTitle: { fontFamily: "'Orbitron', monospace", fontSize: 15, fontWeight: 700, color: "#E8F4F8", marginBottom: 4 },
    timelineOrg: { fontSize: 12, color: "#00FF41", marginBottom: 8 },
    timelineDesc: { fontSize: 13.5, lineHeight: 1.7, color: "#9BB5BF" },
    testiGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 28 },
    testiCard: { background: "#0D1B2A", border: "1px solid rgba(0,245,255,0.12)", padding: "28px 24px" },
    stars: { color: "#00FF41", fontSize: 14, marginBottom: 16, letterSpacing: 3 },
    testiText: { fontSize: 14, lineHeight: 1.8, color: "#9BB5BF", fontStyle: "italic", marginBottom: 20 },
    testiName: { fontFamily: "'Orbitron', monospace", fontSize: 12, color: "#E8F4F8", fontWeight: 700 },
    testiRole: { fontSize: 12, color: "#00F5FF" },
    contactGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 },
    input: { width: "100%", background: "rgba(0,245,255,0.05)", border: "1px solid rgba(0,245,255,0.2)", color: "#E8F4F8", padding: "12px 16px", fontSize: 14, fontFamily: "'Inter', sans-serif", marginBottom: 16, outline: "none", boxSizing: "border-box" },
    textarea: { width: "100%", background: "rgba(0,245,255,0.05)", border: "1px solid rgba(0,245,255,0.2)", color: "#E8F4F8", padding: "12px 16px", fontSize: 14, fontFamily: "'Inter', sans-serif", marginBottom: 20, outline: "none", resize: "vertical", minHeight: 120, boxSizing: "border-box" },
    footer: { background: "#020609", borderTop: "1px solid rgba(0,245,255,0.1)", padding: "40px 5%", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 },
    footerLogo: { fontFamily: "'Orbitron', monospace", fontSize: 18, color: "#00F5FF", fontWeight: 700, letterSpacing: 2 },
    footerText: { fontSize: 12, color: "#9BB5BF" },
    socialRow: { display: "flex", gap: 16 },
    socialBtn: { width: 36, height: 36, border: "1px solid rgba(0,245,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", color: "#00F5FF", cursor: "pointer", fontSize: 14 },
    statRow: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 24, marginBottom: 56 },
    stat: { textAlign: "center" },
    statNum: { fontFamily: "'Orbitron', monospace", fontSize: 36, fontWeight: 700, color: "#00F5FF", display: "block" },
    statLabel: { fontSize: 12, color: "#9BB5BF", letterSpacing: 1 },
  };

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Inter:wght@400;500&display=swap" rel="stylesheet" />
      <div style={styles.root}>
        {/* NAV */}
        <nav style={styles.nav}>
          <div style={styles.logo} onClick={() => scrollTo("Home")}>AM_SEC</div>
          <ul style={styles.navLinks}>
            {NAV_LINKS.map(id => (
              <li key={id} style={styles.navLink(active, id)} onClick={() => scrollTo(id)}>{id}</li>
            ))}
          </ul>
        </nav>

        {/* HERO */}
        <section id="Home" style={styles.hero}>
          <canvas ref={canvasRef} style={styles.canvas} />
          <div style={styles.heroContent}>
            <p style={styles.eyebrow}>⬡ Security Cleared Professional</p>
            <h1 style={styles.h1}>
              <span style={styles.cyan}>Abdirahman</span><br />Mosaed
            </h1>
            <div style={styles.typingLine}>
              {typed}<span style={{ opacity: showCursor ? 1 : 0, color: "#00F5FF" }}>|</span>
            </div>
            <p style={styles.heroBio}>
              7+ years defending enterprise networks, critical infrastructure, and cloud environments against advanced persistent threats. From medieval roots to modern attacks — I learn everything to keep your assets secure.
            </p>
            <div style={styles.btnRow}>
              <button style={styles.btnPrimary} onClick={() => scrollTo("Contact")}>Hire Me Now</button>
              <button style={styles.btnOutline} onClick={() => scrollTo("Projects")}>View Projects</button>
            </div>
          </div>
        </section>

        {/* STATS */}
        <div style={{ background: "#0A1520", padding: "60px 5%", borderTop: "1px solid rgba(0,245,255,0.08)" }}>
          <div style={styles.statRow}>
            {[["07+","Years Experience"],["150+","Projects Completed"],["50K+","Endpoints Secured"],["99%","Client Satisfaction"]].map(([n,l]) => (
              <div key={l} style={styles.stat}>
                <span style={styles.statNum}>{n}</span>
                <span style={styles.statLabel}>{l}</span>
              </div>
            ))}
          </div>
        </div>

        {/* SERVICES */}
        <section id="Services" style={styles.section}>
          <p style={styles.sectionLabel}>⬡ What I Do</p>
          <h2 style={styles.h2}>Which <span style={styles.accent}>Service</span> I Provide</h2>
          <div style={styles.divider} />
          <div style={styles.grid2}>
            {SERVICES.map(s => (
              <div key={s.title} style={styles.card}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.5)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.15)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={styles.cardIcon}>{s.icon}</div>
                <div style={styles.cardTitle}>{s.title}</div>
                <div style={styles.cardDesc}>{s.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="About" style={styles.sectionAlt}>
          <p style={styles.sectionLabel}>⬡ Who I Am</p>
          <h2 style={styles.h2}>Provide <span style={styles.cyan}>Advanced</span> Security<br />For Advanced Threat</h2>
          <div style={styles.divider} />
          <div style={{ ...styles.aboutGrid, gridTemplateColumns: "1fr 1fr" }}>
            <div>
              <p style={styles.aboutText}>
                I began my career as an engineer before transitioning into cybersecurity, where I have spent over 7 years protecting organizations from increasingly sophisticated threats. My methodology combines deep technical expertise with business context — security that enables rather than obstructs.
              </p>
              <p style={{ ...styles.aboutText, marginTop: 20 }}>
                Specializing in red team operations, SOC architecture, and cloud-native security, I have helped companies across fintech, healthcare, and critical infrastructure establish defense-in-depth postures that hold under real adversarial pressure.
              </p>
              <div style={{ marginTop: 32 }}>
                {["Certified And Professional Expert", "Security On A Global Scale", "24/7 Premium Support"].map(t => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <div style={{ width: 8, height: 8, background: "#00FF41", flexShrink: 0 }} />
                    <span style={{ fontSize: 14, color: "#E8F4F8", fontFamily: "'Orbitron', monospace", letterSpacing: 0.5 }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <div ref={skillsRef}>
              {SKILLS.map(s => (
                <div key={s.name} style={styles.skillRow}>
                  <div style={styles.skillLabel}><span>{s.name}</span><span style={{ color: "#00F5FF" }}>{s.pct}%</span></div>
                  <div style={styles.skillTrack}><div style={styles.skillFill(s.pct, skillsVisible)} /></div>
                </div>
              ))}
              <div style={{ marginTop: 32 }}>
                <p style={{ ...styles.sectionLabel, marginBottom: 16 }}>Certifications</p>
                <div>{CERTS.map(c => <span key={c} style={styles.certBadge}>✓ {c}</span>)}</div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="Projects" style={styles.section}>
          <p style={styles.sectionLabel}>⬡ My Work</p>
          <h2 style={styles.h2}>Issues With <span style={styles.accent}>Recent Fixes</span></h2>
          <div style={styles.divider} />
          <div style={styles.projGrid}>
            {PROJECTS.map(p => (
              <div key={p.title} style={styles.projCard}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.4)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,245,255,0.12)"; }}>
                <div style={styles.projYear}>{p.year}</div>
                <div style={styles.projTag}>{p.tag}</div>
                <div style={styles.projTitle}>{p.title}</div>
                <div style={styles.cardDesc}>{p.desc}</div>
                <div style={{ marginTop: 20, fontSize: 12, color: "#00F5FF", fontFamily: "'Orbitron', monospace", cursor: "pointer", letterSpacing: 1 }}>VIEW CASE STUDY →</div>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="Achievements" style={styles.sectionAlt}>
          <p style={styles.sectionLabel}>⬡ Awards</p>
          <h2 style={styles.h2}>My <span style={styles.cyan}>Achievements</span></h2>
          <div style={styles.divider} />
          <div style={styles.timeline}>
            <div style={styles.timelineLine} />
            {ACHIEVEMENTS.map(a => (
              <div key={a.title} style={styles.timelineItem}>
                <div style={styles.timelineDot} />
                <div style={styles.timelineYear}>{a.year}</div>
                <div style={styles.timelineTitle}>{a.title}</div>
                <div style={styles.timelineOrg}>{a.org}</div>
                <div style={styles.timelineDesc}>{a.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="Testimonials" style={styles.section}>
          <p style={styles.sectionLabel}>⬡ Client Feedback</p>
          <h2 style={styles.h2}>What They <span style={styles.accent}>Say About Me</span></h2>
          <div style={styles.divider} />
          <div style={styles.testiGrid}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={styles.testiCard}>
                <div style={styles.stars}>{"★".repeat(t.rating)}</div>
                <p style={styles.testiText}>"{t.text}"</p>
                <div style={styles.testiName}>{t.name}</div>
                <div style={styles.testiRole}>{t.role}</div>
              </div>
            ))}
          </div>
          {/* Client logos */}
          <div style={{ marginTop: 64, display: "flex", flexWrap: "wrap", gap: 24, justifyContent: "center", alignItems: "center" }}>
            {["Skrill","hooli","FedEx","NETFLIX","bing","ebay"].map(b => (
              <div key={b} style={{ padding: "12px 28px", border: "1px solid rgba(0,245,255,0.1)", fontSize: 16, color: "rgba(232,244,248,0.3)", fontWeight: 700, letterSpacing: 1 }}>{b}</div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="Contact" style={styles.sectionAlt}>
          <p style={styles.sectionLabel}>⬡ Get In Touch</p>
          <h2 style={styles.h2}>Let's <span style={styles.cyan}>Work Together</span></h2>
          <div style={styles.divider} />
          <div style={styles.contactGrid}>
            <div>
              <p style={{ ...styles.aboutText, marginBottom: 32 }}>
                I am a cybersecurity specialist with experience across a variety of industries. Available for consulting, full-time roles, and long-term retainers. Response within 24 hours guaranteed.
              </p>
              {[["📧","abdirahman.mosaed@email.com"],["📱","+1 (555) 000-0000"],["📍","Available Worldwide — Remote"]].map(([ico, val]) => (
                <div key={val} style={{ display: "flex", gap: 16, marginBottom: 24, alignItems: "center" }}>
                  <div style={{ width: 44, height: 44, border: "1px solid rgba(0,245,255,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>{ico}</div>
                  <span style={{ fontSize: 14, color: "#9BB5BF" }}>{val}</span>
                </div>
              ))}
            </div>
            <div>
              {sent ? (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                  <p style={{ fontFamily: "'Orbitron', monospace", color: "#00FF41", fontSize: 16 }}>Message Transmitted</p>
                  <p style={{ color: "#9BB5BF", fontSize: 14 }}>I'll respond within 24 hours.</p>
                </div>
              ) : (
                <>
                  <input style={styles.input} placeholder="Your Name" value={contactForm.name} onChange={e => setContactForm(f => ({...f, name: e.target.value}))} />
                  <input style={styles.input} placeholder="Email Address" value={contactForm.email} onChange={e => setContactForm(f => ({...f, email: e.target.value}))} />
                  <input style={styles.input} placeholder="Subject" value={contactForm.subject} onChange={e => setContactForm(f => ({...f, subject: e.target.value}))} />
                  <textarea style={styles.textarea} placeholder="Your Message" value={contactForm.message} onChange={e => setContactForm(f => ({...f, message: e.target.value}))} />
                  <button style={styles.btnPrimary} onClick={() => { if (contactForm.name && contactForm.email) setSent(true); }}>Send Message →</button>
                </>
              )}
            </div>
          </div>
          {/* Newsletter */}
          <div style={{ marginTop: 64, borderTop: "1px solid rgba(0,245,255,0.1)", paddingTop: 48, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
            <div>
              <p style={{ fontFamily: "'Orbitron', monospace", fontSize: 12, color: "#00F5FF", letterSpacing: 2, marginBottom: 8 }}>GET ALL MY UPDATES</p>
              <p style={{ fontSize: 13, color: "#9BB5BF" }}>Security research, threat intel briefings, and career tips.</p>
            </div>
            <div style={{ display: "flex", gap: 0 }}>
              <input style={{ ...styles.input, margin: 0, width: 240, borderRight: "none" }} placeholder="Enter Email Address" />
              <button style={{ ...styles.btnPrimary, whiteSpace: "nowrap" }}>Subscribe Now</button>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={styles.footer}>
          <div style={styles.footerLogo}>AM_SEC</div>
          <div style={{ textAlign: "center" }}>
            <div style={{ display: "flex", gap: 32, justifyContent: "center", marginBottom: 12, flexWrap: "wrap" }}>
              {["Web Security","Enterprise Security","Network Security"].map(l => (
                <span key={l} style={{ fontSize: 12, color: "#9BB5BF", cursor: "pointer", letterSpacing: 1 }}>{l}</span>
              ))}
            </div>
            <p style={{ ...styles.footerText, margin: 0 }}>© 2024 Abdirahman Mosaed. All Rights Reserved.</p>
          </div>
          <div style={styles.socialRow}>
            {["𝕏","in","gh","yt"].map(s => (
              <div key={s} style={styles.socialBtn}>{s}</div>
            ))}
          </div>
        </footer>
      </div>
    </>
  );
}
