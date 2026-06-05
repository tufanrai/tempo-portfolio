import { useState, useEffect, useRef } from "react";
import profile from "../public/WhatsApp Image 2026-06-01 at 10.00.09 am.jpeg";

const skills = [
  { label: "IIoT Engineer", color: "#00d4ff" },
  { label: "ML & Neural Networks", color: "#a78bfa" },
  { label: "Python / Data Science", color: "#34d399" },
  { label: "AI & Automation", color: "#f59e0b" },
];

const stats = [
  { value: "10+", label: "Years in Academy" },
  { value: "6+", label: "Years AI & IoT" },
  { value: "4+", label: "Years Telecom" },
  { value: "2+", label: "Years AWS Cloud" },
];

const tags = [
  "Industrial IoT",
  "Neural Networks",
  "Machine Learning",
  "AWS Cloud",
  "Python",
  "Data Science",
  "Automation",
  "NextGen",
];

function useTypewriter(words: any, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: any;
    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }
    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

function AnimatedCounter({
  target,
  duration = 1800,
}: {
  target?: any;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const num = parseInt(target);
          const step = Math.ceil(num / (duration / 16));
          let current = 0;
          const timer = setInterval(() => {
            current = Math.min(current + step, num);
            setCount(current);
            if (current >= num) clearInterval(timer);
          }, 16);
        }
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count}+</span>;
}

const roles = [
  "IIoT Engineer",
  "ML & AI Expert",
  "Data Scientist",
  "Automation Specialist",
];

export default function HeroSection() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [loaded, setLoaded] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const typewriter = useTypewriter(roles);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handleMouse = (e: any) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const tiltX = (mousePos.y - 50) * 0.04;
  const tiltY = (mousePos.x - 50) * -0.04;

  return (
    <div
      ref={heroRef}
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "#050a14",
        fontFamily: "'Sora', 'DM Sans', sans-serif",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=DM+Mono:wght@400;500&family=Playfair+Display:ital,wght@1,700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes floatOrb {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-30px) scale(1.05); }
        }
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.9); opacity: 0.6; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        @keyframes scanline {
          0% { top: -5%; }
          100% { top: 105%; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes tagFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes gridMove {
          0% { background-position: 0 0; }
          100% { background-position: 40px 40px; }
        }

        .hero-card:hover .photo-glow {
          opacity: 1 !important;
        }
        .skill-chip:hover {
          transform: translateY(-3px) scale(1.04) !important;
          box-shadow: 0 8px 30px rgba(0,212,255,0.25) !important;
        }
        .stat-card:hover {
          transform: translateY(-5px) !important;
          border-color: rgba(0,212,255,0.4) !important;
          background: rgba(0,212,255,0.06) !important;
        }
        .tag-badge:hover {
          transform: translateY(-4px) scale(1.08) !important;
          box-shadow: 0 6px 20px rgba(167,139,250,0.35) !important;
        }
      `}</style>

      {/* Animated grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
          linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)
        `,
          backgroundSize: "40px 40px",
          animation: "gridMove 8s linear infinite",
          pointerEvents: "none",
        }}
      />

      {/* Orbs */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,212,255,0.12) 0%, transparent 70%)",
          top: "-10%",
          left: "-5%",
          animation: "floatOrb 8s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(167,139,250,0.1) 0%, transparent 70%)",
          bottom: "-10%",
          right: "-5%",
          animation: "floatOrb 10s ease-in-out infinite reverse",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(52,211,153,0.08) 0%, transparent 70%)",
          top: "40%",
          right: "15%",
          animation: "floatOrb 6s ease-in-out infinite 2s",
          pointerEvents: "none",
        }}
      />

      {/* Dynamic spotlight following mouse */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle 500px at ${mousePos.x}% ${mousePos.y}%, rgba(0,212,255,0.06), transparent 70%)`,
          transition: "background 0.1s ease",
          pointerEvents: "none",
        }}
      />

      {/* Main content */}
      <div
        style={{
          maxWidth: 1280,
          width: "100%",
          padding: "60px 32px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 60,
          alignItems: "center",
        }}
      >
        {/* LEFT — Text */}
        <div
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.9s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {/* Status pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(0,212,255,0.08)",
              border: "1px solid rgba(0,212,255,0.25)",
              borderRadius: 100,
              padding: "6px 16px",
              marginBottom: 28,
              animation: loaded ? "fadeIn 0.6s ease 0.3s both" : "none",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "#00d4ff",
                animation: "blink 1.5s ease-in-out infinite",
                boxShadow: "0 0 8px #00d4ff",
              }}
            />
            <span
              style={{
                color: "#00d4ff",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              Available for Projects
            </span>
          </div>

          {/* Name */}
          <div
            style={{
              animation: loaded
                ? "slideUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s both"
                : "none",
            }}
          >
            <div
              style={{
                color: "rgba(255,255,255,0.45)",
                fontSize: 14,
                letterSpacing: 3,
                textTransform: "uppercase",
                marginBottom: 8,
                fontWeight: 500,
              }}
            >
              Hello, I'm
            </div>
            <h1
              style={{
                fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
                fontWeight: 800,
                lineHeight: 1.08,
                marginBottom: 12,
                background:
                  "linear-gradient(135deg, #ffffff 30%, rgba(0,212,255,0.9) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: -1,
              }}
            >
              IIoT Expert &<br />
              <span
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #34d399)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                AI Engineer
              </span>
            </h1>
          </div>

          {/* Typewriter */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 24,
              animation: loaded
                ? "slideUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.35s both"
                : "none",
            }}
          >
            <span
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 15,
                fontFamily: "'DM Mono', monospace",
              }}
            >
              ~/
            </span>
            <span
              style={{
                color: "#00d4ff",
                fontSize: 18,
                fontWeight: 600,
                fontFamily: "'DM Mono', monospace",
                minWidth: 220,
              }}
            >
              {typewriter}
              <span
                style={{ animation: "blink 1s infinite", color: "#00d4ff" }}
              >
                |
              </span>
            </span>
          </div>

          {/* Bio */}
          <p
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: 15,
              lineHeight: 1.75,
              marginBottom: 32,
              maxWidth: 460,
              animation: loaded
                ? "slideUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.5s both"
                : "none",
            }}
          >
            IIoT Engineer at NextGen Automation with a Master's in Automation
            Engineering from Norway. Bridging the gap between industrial systems
            and intelligent automation through AI, ML, and cloud technologies.
          </p>

          {/* Skills chips */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 36,
              animation: loaded
                ? "slideUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.6s both"
                : "none",
            }}
          >
            {skills.map((s, i) => (
              <div
                key={i}
                className="skill-chip"
                onMouseEnter={() => setHoveredSkill(i)}
                onMouseLeave={() => setHoveredSkill(null)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  background:
                    hoveredSkill === i
                      ? "rgba(255,255,255,0.06)"
                      : "rgba(255,255,255,0.04)",
                  border: `1px solid ${hoveredSkill === i ? s.color + "66" : "rgba(255,255,255,0.1)"}`,
                  borderRadius: 8,
                  padding: "7px 14px",
                  cursor: "default",
                  transition: "all 0.25s ease",
                  animationDelay: `${i * 0.08}s`,
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: s.color,
                    boxShadow: `0 0 6px ${s.color}`,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    color: "rgba(255,255,255,0.8)",
                    fontSize: 13,
                    fontWeight: 500,
                  }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Photo + Stats */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(40px)",
            transition: "all 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s",
          }}
        >
          {/* Photo card */}
          <div
            className="hero-card"
            style={{
              position: "relative",
              transform: `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
              transition: "transform 0.15s ease",
            }}
          >
            {/* Rotating ring */}
            <div
              style={{
                position: "absolute",
                inset: -18,
                borderRadius: "50%",
                border: "1.5px solid transparent",
                background:
                  "linear-gradient(#050a14, #050a14) padding-box, linear-gradient(135deg, #00d4ff, #a78bfa, #34d399, #00d4ff) border-box",
                animation: "rotateSlow 6s linear infinite",
              }}
            />
            {/* Pulse rings */}
            <div
              style={{
                position: "absolute",
                inset: -8,
                borderRadius: "50%",
                border: "1px solid rgba(0,212,255,0.35)",
                animation: "pulse-ring 3s ease-out infinite",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: -8,
                borderRadius: "50%",
                border: "1px solid rgba(167,139,250,0.3)",
                animation: "pulse-ring 3s ease-out infinite 1.5s",
              }}
            />

            {/* Glow background */}
            <div
              className="photo-glow"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background:
                  "radial-gradient(circle, rgba(0,212,255,0.25), transparent 70%)",
                opacity: 0.5,
                transition: "opacity 0.4s ease",
                pointerEvents: "none",
              }}
            />

            {/* Photo */}
            <div
              style={{
                width: 200,
                height: 200,
                borderRadius: "50%",
                overflow: "hidden",
                border: "3px solid rgba(0,212,255,0.4)",
                position: "relative",
                boxShadow:
                  "0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(0,212,255,0.2)",
              }}
            >
              <img
                src={profile}
                alt="Profile"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => {
                  // Fallback gradient avatar
                  (e.target as HTMLImageElement).style.display = "none";
                  (
                    (e.target as HTMLImageElement).parentNode as HTMLElement
                  ).style.background =
                    "linear-gradient(135deg, #1a2744, #0d1b33)";
                  (
                    (e.target as HTMLImageElement).parentNode as HTMLElement
                  ).innerHTML = `
                    <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:800;color:rgba(0,212,255,0.5);font-family:Sora,sans-serif;">
                      IIoT
                    </div>
                  `;
                }}
              />
              {/* Scanline effect */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: "20%",
                  background:
                    "linear-gradient(transparent, rgba(0,212,255,0.07), transparent)",
                  animation: "scanline 3.5s linear infinite",
                  pointerEvents: "none",
                }}
              />
            </div>

            {/* Floating badge */}
            <div
              style={{
                position: "absolute",
                bottom: -10,
                right: -16,
                background: "linear-gradient(135deg, #1a2744, #0d2035)",
                border: "1px solid rgba(0,212,255,0.35)",
                borderRadius: 10,
                padding: "8px 14px",
                display: "flex",
                alignItems: "center",
                gap: 6,
                boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                animation: "floatOrb 4s ease-in-out infinite",
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 14,
                  background:
                    "linear-gradient(#EF2B2D 40%, #fff 40%, #fff 60%, #EF2B2D 60%)",
                  position: "relative",
                  borderRadius: 2,
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 5,
                    top: 0,
                    bottom: 0,
                    width: 3,
                    background: "#002868",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: "40%",
                    height: "20%",
                    background: "#002868",
                  }}
                />
              </div>
              <div>
                <div style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>
                  MSc Norway
                </div>
                <div style={{ color: "rgba(0,212,255,0.7)", fontSize: 10 }}>
                  Automation Engg.
                </div>
              </div>
            </div>
          </div>

          {/* Stats grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              width: "100%",
              maxWidth: 380,
            }}
          >
            {stats.map((s, i) => (
              <div
                key={i}
                className="stat-card"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 12,
                  padding: "16px 18px",
                  transition: "all 0.3s ease",
                  cursor: "default",
                  animation: loaded
                    ? `slideUp 0.6s cubic-bezier(0.16,1,0.3,1) ${0.5 + i * 0.1}s both`
                    : "none",
                }}
              >
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    background: "linear-gradient(135deg, #00d4ff, #a78bfa)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    lineHeight: 1.1,
                    fontFamily: "'DM Mono', monospace",
                  }}
                >
                  <AnimatedCounter target={s.value} />
                </div>
                <div
                  style={{
                    color: "rgba(255,255,255,0.45)",
                    fontSize: 11.5,
                    marginTop: 4,
                    fontWeight: 500,
                    letterSpacing: 0.3,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Floating tag badges */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              justifyContent: "center",
              maxWidth: 380,
            }}
          >
            {tags.map((tag, i) => (
              <div
                key={i}
                className="tag-badge"
                style={{
                  background: "rgba(167,139,250,0.08)",
                  border: "1px solid rgba(167,139,250,0.2)",
                  borderRadius: 100,
                  padding: "4px 12px",
                  fontSize: 11,
                  color: "rgba(167,139,250,0.9)",
                  fontWeight: 600,
                  cursor: "default",
                  transition: "all 0.25s ease",
                  animation: `tagFloat ${3 + (i % 3)}s ease-in-out infinite ${i * 0.25}s`,
                  letterSpacing: 0.3,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 120,
          background: "linear-gradient(transparent, rgba(5,10,20,0.8))",
          pointerEvents: "none",
        }}
      />

      {/* Scroll indicator */}
      {/* <div
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          animation: "fadeIn 1s ease 1.5s both",
          opacity: 0,
        }}
      >
        <div
          style={{
            color: "rgba(255,255,255,0.3)",
            fontSize: 11,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          scroll
        </div>
        <div
          style={{
            width: 22,
            height: 34,
            border: "1.5px solid rgba(255,255,255,0.2)",
            borderRadius: 12,
            display: "flex",
            justifyContent: "center",
            paddingTop: 6,
          }}
        >
          <div
            style={{
              width: 4,
              height: 8,
              borderRadius: 2,
              background: "rgba(0,212,255,0.7)",
              animation: "scanline 1.8s ease-in-out infinite",
            }}
          />
        </div>
      </div> */}
    </div>
  );
}
