import { useState, useEffect, useRef } from "react";

/* =====================================================================
   JAS GANDHI — PORTFOLIO
   Warm luxury editorial · Custom cursor · Scroll reveals · Full stack
   ===================================================================== */

const COLORS = {
  cream: "#faf7f2",
  warm0: "#f3ede2",
  warm1: "#e8d9c0",
  warm2: "#c9a876",
  warm3: "#a07240",
  amber: "#c8841e",
  ember: "#b05a18",
  text:  "#1e1208",
  text2: "#5c3d1e",
  text3: "#9a7a52",
  card:  "#fffcf6",
  border:"#e2d0b4",
};

const SKILLS: Record<string, string[]> = {
  "Backend":   ["Java","Spring Boot","Microservices","Spring Security","REST APIs","Node.js","Express.js","JWT","Redis","WebSockets","RabbitMQ"],
  "Frontend":  ["React","Next.js","TypeScript","Tailwind CSS","HTML5","CSS3"],
  "Databases": ["MySQL","PostgreSQL","MongoDB","Prisma ORM","Hibernate","Data JPA"],
  "DevOps":    ["Docker","GitHub Actions","AWS Fundamentals","Vercel","Render"],
  "Learning":  ["MuleSoft Anypoint Platform","Kafka","Stripe API"],
};

const PROJECTS = [
  {
    name: "On-Demand Car Wash System",
    stack: ["Spring Boot","Microservices","Eureka","Stripe","MySQL","RabbitMQ"],
    desc: "Production-grade microservices platform with independent services for booking, payments and user management. Integrated Stripe with webhook handling, Spring Security + JWT, and Netflix Eureka for service discovery.",
    year: "2026",
    demo: "https://github.com/Jassayy",
    color: "#c8841e",
    icon: "🚗",
  },
  {
    name: "MindDump",
    stack: ["Next.js","TypeScript","PostgreSQL","Redis","JWT","Prisma"],
    desc: "Full-stack note-taking app with AI assistant and voice-to-text. Redis caching reduced PostgreSQL load by 60%, supporting 10+ concurrent users with JWT auth.",
    year: "2025",
    demo: "https://github.com/Jassayy",
    color: "#9a7240",
    icon: "🧠",
  },
  {
    name: "Wowlet",
    stack: ["Next.js","TypeScript","PostgreSQL","Clerk","Prisma"],
    desc: "Multi-chain crypto portfolio dashboard supporting MetaMask (Ethereum) and Phantom (Solana) with real-time blockchain API integration.",
    year: "2025",
    demo: "https://github.com/Jassayy",
    color: "#b05a18",
    icon: "💼",
  },
  {
    name: "Sockets",
    stack: ["MongoDB","Express.js","React","Node.js","WebSockets"],
    desc: "Real-time messaging platform with 20+ concurrent users, JWT auth, and 5+ chat rooms backed by MongoDB persistent storage.",
    year: "2024",
    demo: "https://github.com/Jassayy",
    color: "#7a5228",
    icon: "💬",
  },
];

const CLIENT_DEMOS = [
  {
    title: "Restaurant Landing Page",
    desc: "Full menu, reservations, warm photography layout",
    tag: "Food & Beverage",
    url: "#",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
  },
  {
    title: "Café Brand Website",
    desc: "Minimalist brand site with ordering integration",
    tag: "Hospitality",
    url: "#",
    img: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&q=80",
  },
  {
    title: "SaaS Dashboard UI",
    desc: "Analytics dashboard with real-time data charts",
    tag: "Tech / SaaS",
    url: "#",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
  },
  {
    title: "E-commerce Store",
    desc: "Product catalogue with cart & payment flow",
    tag: "E-commerce",
    url: "#",
    img: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&q=80",
  },
];

/* ── Utility: intersection observer hook ── */
function useReveal(): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ── Custom Cursor ── */
function Cursor() {
  const dot   = useRef<HTMLDivElement>(null);
  const ring  = useRef<HTMLDivElement>(null);
  const pos   = useRef({ x: 0, y: 0 });
  const ring_pos = useRef({ x: 0, y: 0 });
  const raf   = useRef<number>(0);
  const [hov, setHov] = useState(false);
  const [clicking, setClicking] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dot.current) {
        dot.current.style.left = e.clientX + "px";
        dot.current.style.top  = e.clientY + "px";
      }
    };
    const down = () => setClicking(true);
    const up   = () => setClicking(false);

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const loop = () => {
      ring_pos.current.x = lerp(ring_pos.current.x, pos.current.x, 0.1);
      ring_pos.current.y = lerp(ring_pos.current.y, pos.current.y, 0.1);
      if (ring.current) {
        ring.current.style.left = ring_pos.current.x + "px";
        ring.current.style.top  = ring_pos.current.y + "px";
      }
      raf.current = requestAnimationFrame(loop);
    };

    const over = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a,button,[data-hover]")) setHov(true);
    };
    const out  = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a,button,[data-hover]")) setHov(false);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup",   up);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout",  out);
    raf.current = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup",   up);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout",  out);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const dotSize   = clicking ? 6 : 8;
  const ringSize  = hov ? 52 : clicking ? 28 : 38;
  const ringBorder = hov ? `2px solid ${COLORS.amber}` : `1.5px solid ${COLORS.warm2}`;

  return (
    <>
      <div ref={dot} style={{
        position: "fixed", pointerEvents: "none", zIndex: 99999,
        width: dotSize, height: dotSize, borderRadius: "50%",
        background: COLORS.amber,
        transform: "translate(-50%,-50%)",
        transition: "width 0.15s, height 0.15s",
        mixBlendMode: "multiply",
      }} />
      <div ref={ring} style={{
        position: "fixed", pointerEvents: "none", zIndex: 99998,
        width: ringSize, height: ringSize, borderRadius: "50%",
        border: ringBorder,
        transform: "translate(-50%,-50%)",
        transition: "width 0.3s cubic-bezier(.23,1,.32,1), height 0.3s cubic-bezier(.23,1,.32,1), border 0.2s",
        background: hov ? "rgba(200,132,30,0.06)" : "transparent",
      }} />
    </>
  );
}

/* ── Nav ── */
function Nav({ active }: { active: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = ["About","Skills","Projects","Work","Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 900,
      padding: "0 48px",
      height: 68,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(250,247,242,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? `1px solid ${COLORS.border}` : "none",
      transition: "background 0.4s, border 0.4s",
    }}>
      <a href="#hero" style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "1.25rem", fontWeight: 700,
        color: COLORS.text, textDecoration: "none", letterSpacing: "-0.02em",
      }}>
        Jas<span style={{ color: COLORS.amber }}>.</span>
      </a>

      {/* Desktop links */}
      <ul style={{ display: "flex", gap: 36, listStyle: "none" }}>
        {links.map(l => (
          <li key={l}>
            <a href={`#${l.toLowerCase()}`} style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.85rem", fontWeight: 500,
              color: active === l.toLowerCase() ? COLORS.amber : COLORS.text2,
              textDecoration: "none",
              transition: "color 0.2s",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={e => (e.target as HTMLElement).style.color = COLORS.amber}
            onMouseLeave={e => (e.target as HTMLElement).style.color = active === l.toLowerCase() ? COLORS.amber : COLORS.text2}
            >{l}</a>
          </li>
        ))}
      </ul>

      <a href="mailto:jasgandhi2004@gmail.com" style={{
        padding: "9px 22px",
        background: COLORS.amber,
        color: "#fff",
        borderRadius: 7,
        fontSize: "0.82rem", fontWeight: 600,
        textDecoration: "none",
        fontFamily: "'DM Sans', sans-serif",
        letterSpacing: "0.02em",
        boxShadow: "0 2px 12px rgba(200,132,30,0.25)",
        transition: "background 0.2s, transform 0.2s",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = COLORS.ember; (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = COLORS.amber; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
      >Hire Me</a>
    </nav>
  );
}

/* ── Hero ── */
function Hero() {
  const [ref, vis] = useReveal();
  const [typed, setTyped] = useState("");
  const roles = ["Full Stack Developer","Backend Engineer","API Integration Specialist","MuleSoft Developer"];
  const roleRef = useRef(0);
  const charRef = useRef(0);
  const delRef  = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const tick = () => {
      const role = roles[roleRef.current];
      if (!delRef.current) {
        charRef.current++;
        setTyped(role.slice(0, charRef.current));
        if (charRef.current === role.length) {
          delRef.current = true;
          timerRef.current = setTimeout(tick, 1800); return;
        }
      } else {
        charRef.current--;
        setTyped(role.slice(0, charRef.current));
        if (charRef.current === 0) {
          delRef.current = false;
          roleRef.current = (roleRef.current + 1) % roles.length;
        }
      }
      timerRef.current = setTimeout(tick, delRef.current ? 45 : 80);
    };
    timerRef.current = setTimeout(tick, 600);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  return (
    <section id="hero" style={{
      minHeight: "100vh",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      alignItems: "center",
      padding: "100px 80px 60px",
      gap: 60,
      position: "relative",
      overflow: "hidden",
      background: `linear-gradient(145deg, ${COLORS.cream} 0%, ${COLORS.warm0} 100%)`,
    }}>
      {/* Warm glow blobs */}
      <div style={{
        position: "absolute", top: -180, right: -100,
        width: 700, height: 700,
        background: "radial-gradient(circle, rgba(200,132,30,0.13) 0%, transparent 68%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", bottom: -120, left: 40,
        width: 400, height: 400,
        background: "radial-gradient(circle, rgba(176,90,24,0.09) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />

      <div ref={ref} style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
        position: "relative", zIndex: 1,
      }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          fontFamily: "'DM Mono', monospace",
          fontSize: "0.74rem", color: COLORS.amber,
          letterSpacing: "0.15em", textTransform: "uppercase",
          marginBottom: 20,
        }}>
          <div style={{
            width: 6, height: 6, borderRadius: "50%",
            background: COLORS.amber,
            animation: "pulseDot 2s infinite",
          }} />
          Available for freelance work
        </div>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2.6rem, 3.8vw, 4rem)",
          fontWeight: 700, lineHeight: 1.1,
          letterSpacing: "-0.03em",
          color: COLORS.text, marginBottom: 14,
        }}>
          Hi, I'm <em style={{ fontStyle: "italic", color: COLORS.amber }}>Jas Gandhi</em>
        </h1>

        <div style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)",
          color: COLORS.text3, marginBottom: 22,
          minHeight: 28,
        }}>
          <span style={{ color: COLORS.text2 }}>{typed}</span>
          <span style={{
            borderRight: `2px solid ${COLORS.amber}`,
            animation: "blink 1s infinite",
            marginLeft: 2,
          }} />
        </div>

        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "1rem", color: COLORS.text2,
          lineHeight: 1.8, maxWidth: 480,
          fontWeight: 300, marginBottom: 36,
        }}>
          Full stack & backend developer with enterprise internship experience at Capgemini.
          I build scalable microservices, polished web apps, and API integrations —
          and I'm available for contract & freelance projects right now.
        </p>

        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {[
            { label: "See My Work", href: "#projects", primary: true },
            { label: "Client Demos", href: "#work",    primary: false },
            { label: "Contact Me",  href: "#contact",  primary: false },
          ].map(({ label, href, primary }) => (
            <a key={label} href={href} style={{
              padding: "12px 26px",
              background: primary ? COLORS.amber : "transparent",
              color: primary ? "#fff" : COLORS.text2,
              border: primary ? "none" : `1.5px solid ${COLORS.border}`,
              borderRadius: 8,
              fontSize: "0.88rem", fontWeight: 600,
              textDecoration: "none",
              fontFamily: "'DM Sans', sans-serif",
              letterSpacing: "0.02em",
              boxShadow: primary ? "0 4px 18px rgba(200,132,30,0.28)" : "none",
              transition: "all 0.22s ease",
              display: "inline-flex", alignItems: "center", gap: 7,
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              if (primary) { el.style.background = COLORS.ember; el.style.transform = "translateY(-2px)"; }
              else { el.style.borderColor = COLORS.warm2; el.style.color = COLORS.text; el.style.transform = "translateY(-2px)"; }
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              if (primary) { el.style.background = COLORS.amber; el.style.transform = "translateY(0)"; }
              else { el.style.borderColor = COLORS.border; el.style.color = COLORS.text2; el.style.transform = "translateY(0)"; }
            }}
            >
              {label} {primary && "→"}
            </a>
          ))}
        </div>

        {/* Stats row */}
        <div style={{
          display: "flex", gap: 32, marginTop: 44,
          paddingTop: 36, borderTop: `1px solid ${COLORS.border}`,
        }}>
          {[
            { val: "8.89", label: "GPA" },
            { val: "4+",   label: "Projects" },
            { val: "2+",   label: "Yrs Coding" },
            { val: "A4",   label: "Capgemini Offer" },
          ].map(({ val, label }) => (
            <div key={label}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.6rem", fontWeight: 700,
                color: COLORS.text, lineHeight: 1,
              }}>{val}</div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.76rem", color: COLORS.text3,
                marginTop: 4, letterSpacing: "0.06em",
                textTransform: "uppercase",
              }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero image collage */}
      <div style={{
        position: "relative", height: 520,
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.9s 0.2s ease, transform 0.9s 0.2s ease",
      }}>
        <div style={{
          position: "absolute", top: 0, left: "10%",
          width: "78%", height: "68%",
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(120,70,20,0.18)",
        }}>
          <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700&q=80"
            alt="Developer workspace"
            style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(135deg, rgba(200,132,30,0.12) 0%, transparent 60%)",
          }} />
        </div>
        <div style={{
          position: "absolute", bottom: 20, left: 0,
          width: "52%", height: "42%",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 16px 40px rgba(120,70,20,0.15)",
          border: `3px solid ${COLORS.cream}`,
        }}>
          <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&q=80"
            alt="Code"
            style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{
          position: "absolute", bottom: 40, right: 0,
          width: "40%", height: "36%",
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: "0 12px 32px rgba(120,70,20,0.13)",
          border: `3px solid ${COLORS.cream}`,
        }}>
          <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80"
            alt="Tech"
            style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        {/* Floating badge */}
        <div style={{
          position: "absolute", top: 28, right: 10,
          background: COLORS.card,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 12,
          padding: "10px 16px",
          boxShadow: "0 8px 24px rgba(120,70,20,0.12)",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.78rem",
          color: COLORS.text2,
          animation: "float 3s ease-in-out infinite",
        }}>
          <div style={{ fontWeight: 700, color: COLORS.text, marginBottom: 2 }}>Capgemini Intern</div>
          <div style={{ color: COLORS.amber, fontSize: "0.72rem" }}>Java · MuleSoft · APIs</div>
        </div>
      </div>
    </section>
  );
}

/* ── Section wrapper ── */
function Section({ id, children, bg, style = {} }: {
  id: string;
  children: React.ReactNode;
  bg?: string;
  style?: React.CSSProperties;
}) {
  return (
    <section id={id} style={{
      padding: "96px 80px",
      background: bg || COLORS.cream,
      ...style,
    }}>
      {children}
    </section>
  );
}

/* ── Section heading ── */
function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} style={{
      marginBottom: 56,
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : "translateY(20px)",
      transition: "opacity 0.7s ease, transform 0.7s ease",
    }}>
      <div style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.72rem", letterSpacing: "0.2em",
        textTransform: "uppercase", color: COLORS.amber,
        marginBottom: 10,
      }}>{eyebrow}</div>
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(1.9rem, 3vw, 2.6rem)",
        fontWeight: 700, color: COLORS.text,
        letterSpacing: "-0.025em", lineHeight: 1.15,
      }}>{title}</h2>
      <div style={{
        width: 48, height: 3, borderRadius: 2,
        background: `linear-gradient(90deg, ${COLORS.amber}, ${COLORS.warm1})`,
        marginTop: 16,
      }} />
    </div>
  );
}

/* ── About ── */
function About() {
  const [ref, vis] = useReveal();
  return (
    <Section id="about" bg={COLORS.warm0}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHead eyebrow="// who I am" title="About Me" />
        <div ref={ref} style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60,
          opacity: vis ? 1 : 0,
          transform: vis ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s 0.1s ease, transform 0.7s 0.1s ease",
        }}>
          <div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem", color: COLORS.text2,
              lineHeight: 1.85, fontWeight: 300, marginBottom: 24,
            }}>
              I'm a final-year B.E. student at <strong style={{ color: COLORS.text, fontWeight: 600 }}>Thakur College of Engineering & Technology, Mumbai</strong> (GPA 8.89), currently interning at <strong style={{ color: COLORS.text, fontWeight: 600 }}>Capgemini India</strong> as a Java Developer & MuleSoft Integration Intern.
            </p>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem", color: COLORS.text2,
              lineHeight: 1.85, fontWeight: 300, marginBottom: 24,
            }}>
              I build production-grade systems — from microservices architectures with Spring Boot to full-stack web applications with Next.js. I love clean APIs, performant backends, and interfaces that feel alive.
            </p>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1.05rem", color: COLORS.text2,
              lineHeight: 1.85, fontWeight: 300,
            }}>
              I have a <strong style={{ color: COLORS.text, fontWeight: 600 }}>confirmed A4 Analyst offer from Capgemini</strong> post-graduation. Right now I'm available for freelance and contract work — let's build something great.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { label: "Education", val: "B.E. — Thakur College of Engineering, Mumbai (2022–2026)" },
              { label: "GPA", val: "8.89 / 10" },
              { label: "Current Role", val: "Java Developer & MuleSoft Integration Intern @ Capgemini" },
              { label: "Joining", val: "A4 Analyst, Capgemini India (post June 2026)" },
              { label: "Location", val: "Mumbai, India" },
              { label: "Available For", val: "Freelance · Contract · Remote" },
            ].map(({ label, val }) => (
              <div key={label} style={{
                display: "flex", gap: 16,
                padding: "14px 20px",
                background: COLORS.card,
                borderRadius: 10,
                border: `1px solid ${COLORS.border}`,
              }}>
                <span style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.72rem", color: COLORS.amber,
                  letterSpacing: "0.06em", minWidth: 110,
                  textTransform: "uppercase", paddingTop: 2,
                }}>{label}</span>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.88rem", color: COLORS.text2, lineHeight: 1.5,
                }}>{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ── Skills ── */
function Skills() {
  const [ref, vis] = useReveal();
  return (
    <Section id="skills" bg={COLORS.cream}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHead eyebrow="// what I know" title="Technical Skills" />
        <div ref={ref} style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 20,
          opacity: vis ? 1 : 0,
          transform: vis ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          {Object.entries(SKILLS).map(([cat, items], ci) => (
            <div key={cat} style={{
              background: COLORS.card,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 14,
              padding: "24px 24px 20px",
              transitionDelay: `${ci * 60}ms`,
              transition: "all 0.25s ease",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = "0 8px 32px rgba(120,70,20,0.10)";
              el.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.boxShadow = "none";
              el.style.transform = "translateY(0)";
            }}
            >
              <div style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.7rem", color: COLORS.amber,
                letterSpacing: "0.14em", textTransform: "uppercase",
                marginBottom: 14,
              }}>{cat}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {items.map(sk => (
                  <span key={sk} style={{
                    padding: "4px 11px",
                    background: COLORS.warm0,
                    border: `1px solid ${COLORS.warm1}`,
                    borderRadius: 20,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.8rem", color: COLORS.text2,
                    fontWeight: 500,
                  }}>{sk}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ── Project Card (separate component to use hooks) ── */
function ProjectCard({ p, i }: { p: typeof PROJECTS[0]; i: number }) {
  const [ref, vis] = useReveal();
  return (
    <div ref={ref} style={{
      display: "grid",
      gridTemplateColumns: i % 2 === 0 ? "1fr 2fr" : "2fr 1fr",
      gap: 0,
      borderRadius: 16,
      overflow: "hidden",
      border: `1px solid ${COLORS.border}`,
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : "translateY(24px)",
      transition: `opacity 0.7s ${i * 80}ms ease, transform 0.7s ${i * 80}ms ease`,
      boxShadow: "0 4px 20px rgba(120,70,20,0.06)",
    }}
    onMouseEnter={e => {
      const el = e.currentTarget as HTMLElement;
      el.style.boxShadow = "0 12px 40px rgba(120,70,20,0.13)";
      el.style.transform = "translateY(-2px)";
      el.style.transition = "all 0.25s ease";
    }}
    onMouseLeave={e => {
      const el = e.currentTarget as HTMLElement;
      el.style.boxShadow = "0 4px 20px rgba(120,70,20,0.06)";
      el.style.transform = "translateY(0)";
    }}
    >
      {i % 2 === 0 && (
        <div style={{
          background: `linear-gradient(160deg, ${p.color}22 0%, ${p.color}11 100%)`,
          borderRight: `1px solid ${COLORS.border}`,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: 32, gap: 12,
        }}>
          <div style={{ fontSize: "3rem" }}>{p.icon}</div>
          <div style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.72rem", color: p.color,
            letterSpacing: "0.1em",
          }}>{p.year}</div>
        </div>
      )}
      <div style={{
        padding: "32px 36px",
        background: COLORS.card,
        order: i % 2 !== 0 ? -1 : 0,
      }}>
        <h3 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.35rem", fontWeight: 700,
          color: COLORS.text, marginBottom: 10,
          letterSpacing: "-0.02em",
        }}>{p.name}</h3>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.92rem", color: COLORS.text2,
          lineHeight: 1.75, marginBottom: 20, fontWeight: 300,
        }}>{p.desc}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
          {p.stack.map(s => (
            <span key={s} style={{
              padding: "3px 10px",
              background: `${p.color}15`,
              border: `1px solid ${p.color}40`,
              borderRadius: 4,
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.72rem", color: p.color,
            }}>{s}</span>
          ))}
        </div>
        <a href={p.demo} target="_blank" rel="noreferrer" style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.85rem", fontWeight: 600,
          color: COLORS.amber, textDecoration: "none",
          borderBottom: `1px solid ${COLORS.amber}40`,
          paddingBottom: 2,
          transition: "color 0.2s, border-color 0.2s",
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = COLORS.ember; (e.currentTarget as HTMLElement).style.borderColor = COLORS.ember; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = COLORS.amber; (e.currentTarget as HTMLElement).style.borderColor = `${COLORS.amber}40`; }}
        >View on GitHub →</a>
      </div>
      {i % 2 !== 0 && (
        <div style={{
          background: `linear-gradient(160deg, ${p.color}22 0%, ${p.color}11 100%)`,
          borderLeft: `1px solid ${COLORS.border}`,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: 32, gap: 12,
        }}>
          <div style={{ fontSize: "3rem" }}>{p.icon}</div>
          <div style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.72rem", color: p.color,
            letterSpacing: "0.1em",
          }}>{p.year}</div>
        </div>
      )}
    </div>
  );
}

/* ── Projects ── */
function Projects() {
  return (
    <Section id="projects" bg={COLORS.warm0}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHead eyebrow="// what I've built" title="Featured Projects" />
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.name} p={p} i={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ── Experience ── */
function Experience() {
  const [ref, vis] = useReveal();
  const exps = [
    {
      role: "Java Developer & MuleSoft Integration Intern",
      company: "Capgemini India",
      period: "Dec 2025 – Present",
      location: "Mumbai",
      points: [
        "Building and integrating Spring Boot microservices with hands-on work across REST API design, service communication, and database integration",
        "Learning and applying MuleSoft Anypoint Platform for enterprise API integration and data flow automation",
        "Serving as Class Representative — coordinating team communication, conducting stand-ups and tracking sprint deliverables",
      ],
    },
    {
      role: "Frontend Developer Intern",
      company: "Intrainz",
      period: "Mar 2023 – Apr 2023",
      location: "Mumbai (Remote)",
      points: [
        "Built 5+ responsive web pages using React, achieving 100% mobile compatibility",
        "Engineered 3 reusable UI components that reduced code duplication by 40%",
      ],
    },
  ];

  return (
    <Section id="experience" bg={COLORS.cream}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHead eyebrow="// where I've worked" title="Experience" />
        <div ref={ref} style={{
          display: "flex", flexDirection: "column", gap: 24,
          opacity: vis ? 1 : 0,
          transform: vis ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          {exps.map((ex, i) => (
            <div key={i} style={{
              background: COLORS.card,
              border: `1px solid ${COLORS.border}`,
              borderRadius: 14,
              padding: "28px 32px",
              display: "grid",
              gridTemplateColumns: "260px 1fr",
              gap: 32,
            }}>
              <div>
                <div style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.1rem", fontWeight: 700,
                  color: COLORS.text, marginBottom: 6,
                }}>{ex.company}</div>
                <div style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.72rem", color: COLORS.amber,
                  letterSpacing: "0.06em", marginBottom: 4,
                }}>{ex.period}</div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.8rem", color: COLORS.text3,
                }}>{ex.location}</div>
              </div>
              <div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "1rem", fontWeight: 600,
                  color: COLORS.text, marginBottom: 14,
                }}>{ex.role}</div>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 9 }}>
                  {ex.points.map((pt, j) => (
                    <li key={j} style={{
                      display: "flex", gap: 10,
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.9rem", color: COLORS.text2, lineHeight: 1.65,
                    }}>
                      <span style={{ color: COLORS.amber, marginTop: 4, flexShrink: 0 }}>▸</span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ── Client Demos ── */
function Work() {
  const [ref, vis] = useReveal();
  return (
    <Section id="work" bg={COLORS.warm0}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHead eyebrow="// built for clients" title="Client Demo Showcase" />
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.95rem", color: COLORS.text2,
          marginTop: -36, marginBottom: 44,
          fontWeight: 300, lineHeight: 1.7,
        }}>
          Live demos built to showcase what I can deliver for your business. Click any card to view the demo.
        </p>
        <div ref={ref} style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 22,
          opacity: vis ? 1 : 0,
          transform: vis ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          {CLIENT_DEMOS.map((d, i) => (
            <a key={i} href={d.url} target="_blank" rel="noreferrer"
              data-hover
              style={{
                display: "block", textDecoration: "none",
                background: COLORS.card,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 14,
                overflow: "hidden",
                transition: "all 0.28s cubic-bezier(.23,1,.32,1)",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(-5px)";
                el.style.boxShadow = "0 16px 48px rgba(120,70,20,0.14)";
                el.style.borderColor = COLORS.warm2;
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
                el.style.borderColor = COLORS.border;
              }}
            >
              <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
                <img src={d.img} alt={d.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover",
                    transition: "transform 0.5s ease" }}
                  onMouseEnter={e => (e.target as HTMLElement).style.transform = "scale(1.05)"}
                  onMouseLeave={e => (e.target as HTMLElement).style.transform = "scale(1)"}
                />
                <div style={{
                  position: "absolute", top: 12, left: 12,
                  padding: "3px 10px",
                  background: "rgba(250,247,242,0.9)",
                  backdropFilter: "blur(8px)",
                  borderRadius: 20,
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.68rem", color: COLORS.amber,
                  letterSpacing: "0.08em",
                }}>{d.tag}</div>
              </div>
              <div style={{ padding: "18px 20px 20px" }}>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.05rem", fontWeight: 700,
                  color: COLORS.text, marginBottom: 6,
                }}>{d.title}</h3>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.85rem", color: COLORS.text2,
                  fontWeight: 300, lineHeight: 1.6,
                }}>{d.desc}</p>
                <div style={{
                  marginTop: 16,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.82rem", fontWeight: 600,
                  color: COLORS.amber,
                  display: "flex", alignItems: "center", gap: 4,
                }}>View Demo →</div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          marginTop: 44, padding: "36px 40px",
          background: `linear-gradient(135deg, ${COLORS.amber}18 0%, ${COLORS.ember}0a 100%)`,
          border: `1px solid ${COLORS.warm1}`,
          borderRadius: 16,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 20,
        }}>
          <div>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.3rem", fontWeight: 700,
              color: COLORS.text, marginBottom: 6,
            }}>Want something like this for your brand?</div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.9rem", color: COLORS.text2, fontWeight: 300,
            }}>I build professional websites tailored to your business in 5–7 days.</div>
          </div>
          <a href="#contact" style={{
            padding: "13px 28px",
            background: COLORS.amber, color: "#fff",
            borderRadius: 8, textDecoration: "none",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.9rem", fontWeight: 600,
            boxShadow: "0 4px 18px rgba(200,132,30,0.28)",
            whiteSpace: "nowrap",
            transition: "background 0.2s, transform 0.2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = COLORS.ember; (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = COLORS.amber; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
          >Let's Talk →</a>
        </div>
      </div>
    </Section>
  );
}

/* ── Contact ── */
function Contact() {
  const [ref, vis] = useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "13px 16px",
    background: COLORS.warm0,
    border: `1.5px solid ${COLORS.border}`,
    borderRadius: 8,
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "0.92rem", color: COLORS.text,
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  return (
    <Section id="contact" bg={COLORS.cream}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionHead eyebrow="// let's work together" title="Get In Touch" />
        <div ref={ref} style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60,
          opacity: vis ? 1 : 0,
          transform: vis ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <div>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1rem", color: COLORS.text2,
              lineHeight: 1.8, fontWeight: 300, marginBottom: 36,
            }}>
              I'm available for freelance web development, contract projects, and API integration work. Whether you need a brand website, a full-stack app, or enterprise integrations — let's talk.
            </p>
            {[
              { icon: "✉", label: "Email", val: "jasgandhi2004@gmail.com", href: "mailto:jasgandhi2004@gmail.com" },
              { icon: "📱", label: "Phone", val: "+91 86689 49970", href: "tel:+918668949970" },
              { icon: "💼", label: "LinkedIn", val: "linkedin.com/in/jasgandhiii", href: "https://linkedin.com/in/jasgandhiii" },
              { icon: "🐙", label: "GitHub", val: "github.com/Jassayy", href: "https://github.com/Jassayy" },
            ].map(({ icon, label, val, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" style={{
                display: "flex", alignItems: "center", gap: 16,
                padding: "14px 18px", marginBottom: 12,
                background: COLORS.card,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10, textDecoration: "none",
                transition: "all 0.22s ease",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.warm2; (e.currentTarget as HTMLElement).style.transform = "translateX(4px)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = COLORS.border; (e.currentTarget as HTMLElement).style.transform = "translateX(0)"; }}
              >
                <span style={{ fontSize: "1.2rem" }}>{icon}</span>
                <div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.68rem", color: COLORS.amber, letterSpacing: "0.1em", textTransform: "uppercase" }}>{label}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: COLORS.text2, fontWeight: 400 }}>{val}</div>
                </div>
              </a>
            ))}
          </div>

          {/* Contact form */}
          <div style={{
            background: COLORS.card,
            border: `1px solid ${COLORS.border}`,
            borderRadius: 16, padding: "32px",
          }}>
            {sent ? (
              <div style={{
                display: "flex", flexDirection: "column", alignItems: "center",
                justifyContent: "center", height: "100%", gap: 16, textAlign: "center",
              }}>
                <div style={{ fontSize: "2.5rem" }}>✅</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700, color: COLORS.text }}>Message sent!</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: COLORS.text2 }}>I'll get back to you within 24 hours.</div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 700, color: COLORS.text, marginBottom: 4 }}>Send a Message</div>
                {(["name","email"] as const).map(field => (
                  <input key={field}
                    type={field === "email" ? "email" : "text"}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={form[field]}
                    onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => (e.target as HTMLElement).style.borderColor = COLORS.amber}
                    onBlur={e => (e.target as HTMLElement).style.borderColor = COLORS.border}
                  />
                ))}
                <textarea
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
                  onFocus={e => (e.target as HTMLElement).style.borderColor = COLORS.amber}
                  onBlur={e => (e.target as HTMLElement).style.borderColor = COLORS.border}
                />
                <button
                  onClick={() => { if (form.name && form.email && form.message) setSent(true); }}
                  style={{
                    padding: "14px",
                    background: COLORS.amber, color: "#fff",
                    border: "none", borderRadius: 8,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.92rem", fontWeight: 600,
                    cursor: "pointer",
                    boxShadow: "0 4px 18px rgba(200,132,30,0.28)",
                    transition: "background 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={e => { (e.target as HTMLElement).style.background = COLORS.ember; (e.target as HTMLElement).style.transform = "translateY(-1px)"; }}
                  onMouseLeave={e => { (e.target as HTMLElement).style.background = COLORS.amber; (e.target as HTMLElement).style.transform = "translateY(0)"; }}
                >Send Message →</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ── Footer ── */
function Footer() {
  return (
    <footer style={{
      background: COLORS.text,
      padding: "40px 80px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      flexWrap: "wrap", gap: 20,
    }}>
      <div>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.2rem", fontWeight: 700,
          color: COLORS.cream, marginBottom: 6, letterSpacing: "-0.02em",
        }}>Jas<span style={{ color: COLORS.amber }}>.</span></div>
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.82rem", color: COLORS.text3,
        }}>Full Stack Developer · Mumbai, India</div>
      </div>
      <div style={{ display: "flex", gap: 24 }}>
        {[
          { label: "GitHub",   href: "https://github.com/Jassayy" },
          { label: "LinkedIn", href: "https://linkedin.com/in/jasgandhiii" },
          { label: "Email",    href: "mailto:jasgandhi2004@gmail.com" },
        ].map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.85rem", color: COLORS.text3,
            textDecoration: "none", transition: "color 0.2s",
          }}
          onMouseEnter={e => (e.target as HTMLElement).style.color = COLORS.amber}
          onMouseLeave={e => (e.target as HTMLElement).style.color = COLORS.text3}
          >{label}</a>
        ))}
      </div>
      <div style={{
        fontFamily: "'DM Mono', monospace",
        fontSize: "0.72rem", color: COLORS.text3,
        letterSpacing: "0.06em",
      }}>© 2026 Jas Gandhi. All rights reserved.</div>
    </footer>
  );
}

/* ── ROOT ── */
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sections = ["hero","about","skills","projects","experience","work","contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); });
      },
      { threshold: 0.4 }
    );
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ background: COLORS.cream, minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
        @keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.8)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @media (pointer: fine) { * { cursor: none !important; } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #faf7f2; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #faf7f2; }
        ::-webkit-scrollbar-thumb { background: #c9a876; border-radius: 3px; }
      `}</style>
      <Cursor />
      <Nav active={activeSection} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Work />
      <Contact />
      <Footer />
    </div>
  );
}