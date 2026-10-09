"use client";

import { useState } from "react";
import {
  Play,
  CheckCircle2,
  ChevronUp,
  Code2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  X,
} from "lucide-react";

const links = {
  github: "https://github.com/varshiniml8",
  linkedin: "https://www.linkedin.com/in/varshiniml88/",
  mail: "mailto:varshiniml777@gmail.com",
  leetcode: "https://leetcode.com/u/varshiniml/",
};

const demoVideos = {
  "Aurevia": "/demos/aurevia.mp4",
  "DocGen": "/demos/docgen.mp4",
  "Multi-Agent Builder": "/demos/multi-agent-builder.mp4",
};


const projects = [
  {
    title: "Aurevia",
    description:
      "A secure cloud-based investment portfolio platform, built with Express.js (Node.js) backend services, Cloud SQL (PostgreSQL), and a Vite + React frontend.",
    image:
      "/img/aurevia.jpg",
    tech: ["Express.js", "PostgreSQL", "React"],
  },
  {
    title: "DocGen",
    description:
      "AI-powered platform that ingests code repositories and generates technical documentation with RAG-based code understanding.",
    image:
      "/img/docgen.jpg",
    tech: ["FastAPI", "ChromaDB", "HTML"],
  },
  {
    title: "Multi-Agent Builder",
    description:
      "An agentic AI platform that turns plain English requirements into specialized AI teams that automatically collaborate, remember, and execute multi-step workflows.",
    image:
      "/img/multi-agent-builder.jpg",
    tech: ["FastAPI", "LLM", "LangGraph", "ChromaDB", "Tool Calling", "Streamlit"],
  },
];

const techStack = [
  {
    title: "AI & ML ENGINEERING",
    items: [
      "LLMs",
      "RAG",
      "AI Agents",
      "Multi-Agent Systems",
      "Prompt Engineering",
      "Fine-Tuning / LoRA",
      "Evals",
      "Context Engineering",
      "Tool Calling",
      "MCP",
      "Embeddings",
    ],
  },
  {
    title: "AI FRAMEWORKS",
    items: ["LangChain", "LangGraph", "CrewAI", "Ollama", "Anthropic", "OpenAI"],
  },
  {
    title: "CLOUD & AI INFRA",
    items: ["Python", "FastAPI", "AWS", "GCP", "Vertex AI", "Firebase", "Docker", "Git", "GitHub Actions", "Streamlit", "Postman", "n8n"],
  },
  {
    title: "SOFTWARE",
    items: ["React", "NodeJS", "FastAPI", "Python", "Java"],
  },
  {
    title: "DATABASE",
    items: ["PostgreSQL"],
  },
];

const achievements = [
  { number: "01", title: "Google Cloud Arcade Cohort 2 Champion", company: "Google Cloud", badge: "WIN", year: "", location: "", icon: "G" },
  { number: "02", title: "Udacity AWS AI & ML Scholar Graduate", company: "Udacity", badge: "TOP", year: "", location: "", icon: "U" },
];

const education = [
  {
    school: "Reva University",
    degree: "B.Tech in CSE (AIML)",
    duration: "2023 – 2027",
  },
];

const extracurriculars = [
  {
    role: "Google Student Developer Ambassador",
    bullets: [
      "Organised technical workshops and webinars on Google developer tools, driving campus community engagement and hands-on developer participation.",
      "Collaborated with a team of ambassadors to grow the developer community and improve participation rates across events.",
    ],
  },
  {
    role: "AIVerse Club — Technical Team Member",
    bullets: [
      "Contributed to AI/ML learning sessions and technical discussions, building practical depth in emerging technologies alongside coursework.",
      "Co-organised knowledge-sharing events and collaborative problem-solving sessions within the club.",
    ],
  },
];

const iconMap = {
  LLMs: "✦", RAG: "⌕", "AI Agents": "♙", "Multi-Agent Systems": "⌘", "Prompt Engineering": "⚡",
  "Fine-Tuning / LoRA": "⌘", Evals: "◈", "Context Engineering": "▣", "Tool Calling": "⌁", MCP: "✣",
  Embeddings: "♧", "Multi-Modal AI": "◉", "Voice AI Agents": "♬", LangChain: "∞", LangGraph: "⌗",
  LlamaIndex: "◈", CrewAI: "✣", Ollama: "♧", Anthropic: "AI", OpenAI: "◉", OpenCV: "◌", OCR: "⌗",
  Tesseract: "⌕", TrOCR: "⚙", Python: "🐍", FastAPI: "ϟ", AWS: "aws", GCP: "☁", "Vertex AI": "☁",
  Firebase: "♨", Docker: "🐳", Git: "◆", "GitHub Actions": "⌘", Streamlit: "♛", Postman: "◉",
  LiveKit: "▱", n8n: "⌁", Solidity: "◆", Ethereum: "♦", Solana: "≡", Rust: "Ⓡ", TypeScript: "TS",
  "React": "⚛", "NodeJS": "⬢", Java: "☕", PostgreSQL: "▤",
};

export default function Home() {
  const [activeDemo, setActiveDemo] = useState(null);
  return (
    <main className="pv-page">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Space+Mono:wght@400;700&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&display=swap");

        .pv-page {
          min-height: 100vh;
          background: #020405;
          color: #e8e8e8;
        }
        .pv-page ::selection { background: rgba(16,185,129,.3); }
        .mono { font-family: "DM Mono", monospace; }
        .pixel { font-family: "Space Mono", monospace; }
        .serif { font-family: "Playfair Display", serif; }

        .pv-container { max-width: 1550px; margin: 0 auto; padding: 0 20px; }
        @media (min-width: 640px) { .pv-container { padding: 0 32px; } }
        @media (min-width: 1024px) { .pv-container { padding: 0 40px; } }

        .pv-hero-wrap { position: relative; height: 310px; overflow: hidden; border-bottom: 1px solid rgba(255,255,255,.1); }
        @media (min-width: 640px) { .pv-hero-wrap { height: 350px; } }
        @media (min-width: 1024px) { .pv-hero-wrap { height: 390px; } }
        .pv-hero-img { height: 100%; width: 100%; object-fit: cover; object-position: center; opacity: .55; }
        .pv-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to top, #020405 0%, rgba(2,4,5,.4) 55%, rgba(0,0,0,.3) 100%); }

        .pv-avatar { height: 144px; width: 144px; overflow: hidden; border-radius: 9999px; border: 5px solid #020405; background: linear-gradient(135deg, rgba(16,185,129,.25), rgba(99,102,241,.25)); box-shadow: 0 20px 40px rgba(0,0,0,.5); display: flex; align-items: center; justify-content: center; }
        @media (min-width: 640px) { .pv-avatar { height: 160px; width: 160px; } }
        .pv-avatar-initials { font-size: 44px; font-weight: 600; color: #fff; }

        .pv-check { color: #020405; }

        .pv-btn-primary { border: 1px solid rgba(255,255,255,.2); background: linear-gradient(to right, rgba(99,102,241,.4), rgba(168,85,247,.4), rgba(16,185,129,.3)); box-shadow: 0 0 25px rgba(124,58,237,.25); transition: transform .2s ease; }
        .pv-btn-primary:hover { transform: scale(1.03); }
        .pv-btn-ghost { border: 1px solid rgba(255,255,255,.15); background: rgba(255,255,255,.04); transition: background .2s ease; }
        .pv-btn-ghost:hover { background: rgba(255,255,255,.08); }
        .pv-social-btn { border: 1px solid rgba(255,255,255,.15); background: rgba(255,255,255,.04); transition: all .2s ease; }
        .pv-social-btn:hover { transform: translateY(-4px); border-color: rgba(255,255,255,.3); background: rgba(255,255,255,.09); }

        .pv-panel { background: rgba(255,255,255,.07); }
        .pv-less-btn { background: #f4f4f5; color: #27272a; }
        .pv-coding-link { text-decoration: none; color: inherit; transition: background .2s ease; }
        .pv-coding-link:hover { background: rgba(255,255,255,.02); }
        a.pv-social-btn, a.pv-btn-ghost { text-decoration: none; }

        .pv-project-card { overflow: hidden; border-bottom: 1px solid rgba(255,255,255,.1); border-right: 1px solid rgba(255,255,255,.1); transition: background .3s ease; }
        .pv-project-card:hover { background: rgba(255,255,255,.015); }
        .pv-demo-btn { display: inline-flex; align-items: center; gap: 6px; border-radius: 9999px; border: 1px solid rgba(255,255,255,.2); background: rgba(255,255,255,.06); padding: 6px 14px; font-size: 11px; font-weight: 700; color: #e4e4e7; cursor: pointer; transition: all .2s ease; }
        .pv-demo-btn:hover { background: rgba(16,185,129,.15); border-color: rgba(16,185,129,.5); color: #34d399; }
        .pv-modal { position: fixed; inset: 0; z-index: 50; display: flex; align-items: center; justify-content: center; padding: 20px; background: rgba(0,0,0,.8); }
        .pv-modal-box { width: 100%; max-width: 980px; overflow: hidden; border-radius: 12px; border: 1px solid rgba(255,255,255,.15); background: #0a0d0e; box-shadow: 0 30px 80px rgba(0,0,0,.6); }
        .pv-modal-head { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,.1); }
        .pv-modal-close { display: grid; place-items: center; height: 32px; width: 32px; border-radius: 9999px; border: 1px solid rgba(255,255,255,.15); background: rgba(255,255,255,.05); color: #d4d4d8; cursor: pointer; }
        .pv-modal-close:hover { background: rgba(255,255,255,.12); }
        .pv-project-card img { transition: transform .6s ease, filter .6s ease; filter: brightness(.72) saturate(.75); }
        .pv-project-card:hover img { transform: scale(1.04); filter: brightness(.9) saturate(1); }
        .pv-project-img { aspect-ratio: 16 / 8; width: 100%; object-fit: cover; }
        .pv-project-desc { max-width: 580px; }
        .pv-tag { background: rgba(255,255,255,.05); font-size: 10px; }
        .pv-live-badge { background: rgba(16,185,129,.1); color: #34d399; font-size: 10px; }

        .pv-tech-pill { display: flex; align-items: center; gap: 8px; border-radius: 12px; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.035); padding: 10px 16px; font-size: 12px; font-weight: 700; color: #d4d4d8; box-shadow: 0 8px 30px rgba(0,0,0,.2); transition: all .25s ease; }
        .pv-tech-pill:hover { transform: translateY(-2px); border-color: rgba(255,255,255,.3); background: rgba(255,255,255,.08); }
        .pv-tech-grid { display: grid; gap: 24px; padding: 28px 0; }
        @media (min-width: 1024px) { .pv-tech-grid { grid-template-columns: 240px 1fr; } }
        .pv-tech-label { font-size: 10px; font-weight: 700; letter-spacing: .4em; color: #71717a; padding-top: 8px; }

        .pv-achieve-row { display: grid; grid-template-columns: 38px 1fr; gap: 12px; border-bottom: 1px solid rgba(255,255,255,.1); padding: 20px 16px; align-items: center; }
        .pv-achieve-row:last-child { border-bottom: none; }
        @media (min-width: 640px) { .pv-achieve-row { grid-template-columns: 50px 60px 1fr auto; gap: 16px; padding: 20px 24px; } }
        .pv-achieve-icon { display: none; height: 48px; width: 48px; place-items: center; border-radius: 9999px; border: 1px solid rgba(255,255,255,.15); background: rgba(255,255,255,.04); font-size: 20px; font-weight: 700; }
        @media (min-width: 640px) { .pv-achieve-icon { display: grid; } }
        .pv-badge { border-radius: 6px; padding: 4px 8px; font-size: 9px; font-weight: 700; letter-spacing: .2em; }
        .pv-badge-win { border: 1px solid rgba(16,185,129,.3); background: rgba(16,185,129,.1); color: #34d399; }
        .pv-badge-top { border: 1px solid rgba(14,165,233,.3); background: rgba(14,165,233,.1); color: #38bdf8; }

        .pv-footer-box { border: 1px solid rgba(255,255,255,.1); padding: 28px; }
        @media (min-width: 640px) { .pv-footer-box { padding: 40px; } }
        @media (min-width: 1024px) { .pv-footer-box { padding: 56px; } }
        .pv-footer-badge { display: inline-flex; align-items: center; gap: 8px; border-radius: 6px; border: 1px solid rgba(16,185,129,.3); background: rgba(16,185,129,.05); padding: 12px 16px; font-size: 12px; font-weight: 700; letter-spacing: .15em; color: #34d399; }

        .pv-edu-row { display: flex; flex-direction: column; gap: 4px; padding: 20px 24px; border-bottom: 1px solid rgba(255,255,255,.1); }
        .pv-edu-row:last-child { border-bottom: none; }
        @media (min-width: 640px) { .pv-edu-row { flex-direction: row; align-items: center; justify-content: space-between; } }

        .pv-extra-block { padding: 24px; border-bottom: 1px solid rgba(255,255,255,.1); }
        .pv-extra-block:last-child { border-bottom: none; }
        .pv-extra-bullet { display: flex; gap: 8px; margin-top: 8px; }
        .pv-extra-bullet::before { content: "—"; color: #34d399; flex-shrink: 0; }
      `}</style>

      {/* ================= HERO ================= */}
      <section>
        <div className="pv-hero-wrap">
          <img
            src="/img/hero.jpg"
            alt="Hero"
            className="pv-hero-img"
          />
          <div className="pv-hero-overlay" />
        </div>

        <div className="pv-container">
          <div style={{ position: "relative", marginTop: -80 }}>
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="pv-avatar">
                  <img
                    src="/img/profile.jpg"
                    alt="Varshini M L"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h1 className="serif italic" style={{ fontSize: 36, color: "#fff", letterSpacing: "-0.01em" }}>
                      Varshini M L
                    </h1>
                    <CheckCircle2 className="pv-check h-6 w-6" fill="#0ea5e9" />
                  </div>
                  <p className="mono mt-3 text-sm" style={{ color: "#a1a1aa" }}>
                    <span style={{ color: "#d4d4d8" }}>21</span>
                    <span className="mx-1">·</span>
                    <span style={{ color: "#d4d4d8" }}>AIML</span>
                    <span className="mx-1">·</span>
                    <span style={{ color: "#d4d4d8" }}>Software</span>
                    <span className="mx-1">·</span>
                    <span style={{ color: "#d4d4d8" }}>Cloud</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 pb-2 lg:items-end">
                <div className="flex flex-wrap gap-2">
                  <SocialButton icon={<Github size={18} />} href={links.github} />
                  <SocialButton icon={<Linkedin size={18} />} href={links.linkedin} />
                  <SocialButton icon={<Mail size={18} />} href={links.mail} />
                  <SocialButton icon={<Code2 size={18} />} href={links.leetcode} />
                </div>

                <div className="flex gap-3">
                  <button className="mono pv-btn-primary" style={{ borderRadius: 9999, padding: "10px 20px", fontSize: 12, fontWeight: 700, color: "#fff" }}>
                    Open for opportunities
                  </button>
                  <button className="mono pv-btn-ghost" style={{ display: "flex", alignItems: "center", gap: 8, borderRadius: 9999, padding: "10px 16px", fontSize: 12, color: "#d4d4d8" }}>
                    <X size={14} />
                    DM me
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CODING ACTIVITY ================= */}
      <section className="pv-container" style={{ marginTop: 40 }}>
        <div style={{ border: "1px solid rgba(255,255,255,.1)" }}>
          <SectionTitle title="Coding Activity" />
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="pv-coding-link flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between md:p-10"
          >
            <div className="flex items-center gap-4">
              <div className="pv-panel grid h-12 w-12 place-items-center rounded-xl">
                <Github size={25} />
              </div>
              <div className="mono text-sm font-bold" style={{ color: "#e4e4e7" }}>
                GitHub — varshiniml8
              </div>
            </div>

            <span className="pv-less-btn mono flex shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-xs font-bold">
              View activity <ChevronUp size={15} style={{ transform: "rotate(90deg)" }} />
            </span>
          </a>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="pv-container" style={{ marginTop: 48 }}>
        <SectionTitle title="Projects" />
        <div className="grid md:grid-cols-2" style={{ borderLeft: "1px solid rgba(255,255,255,.1)", borderTop: "1px solid rgba(255,255,255,.1)" }}>
          {projects.map((project) => (
            <article key={project.title} className="pv-project-card group">
              <div className="overflow-hidden">
                <img src={project.image} alt={project.title} className="pv-project-img" />
              </div>
              <div className="p-5 sm:p-7">
                <h3 className="pixel font-bold" style={{ fontSize: 18, lineHeight: 1.4, color: "#e4e4e7" }}>
                  {project.title}
                </h3>
                <p className="pv-project-desc mono mt-3 text-sm leading-6" style={{ color: "#a1a1aa" }}>
                  {project.description}
                </p>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span key={item} className="pv-tag mono flex h-7 items-center justify-center rounded font-bold" style={{ padding: "0 10px", color: "#a1a1aa" }}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveDemo(project.title)}
                      className="pv-demo-btn mono"
                    >
                      <Play size={12} fill="currentColor" />
                      Demo
                    </button>
                    {project.live && (
                      <span className="pv-live-badge mono flex items-center gap-1.5 rounded-full font-bold" style={{ padding: "6px 12px" }}>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: "#34d399" }} />
                        Live
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ================= TECH STACK ================= */}
      <section className="pv-container" style={{ marginTop: 48 }}>
        <SectionTitle title="Tech Stack" />
        <div>
          {techStack.map((group, i) => (
            <div key={group.title} className="pv-tech-grid" style={{ borderTop: i === 0 ? "none" : "1px solid rgba(255,255,255,.1)" }}>
              <div className="pv-tech-label">{group.title}</div>
              <div className="flex flex-wrap gap-3">
                {group.items.map((tech) => (
                  <TechPill key={tech} name={tech} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= EXTRACURRICULARS ================= */}
      <section className="pv-container" style={{ marginTop: 48 }}>
        <SectionTitle title="Extracurriculars" />
        <div style={{ border: "1px solid rgba(255,255,255,.1)", borderTop: "none" }}>
          {extracurriculars.map((item) => (
            <div key={item.role} className="pv-extra-block">
              <h3 className="mono text-sm font-bold" style={{ color: "#e4e4e7" }}>{item.role}</h3>
              {item.bullets.map((bullet) => (
                <p key={bullet} className="pv-extra-bullet mono text-xs leading-6" style={{ color: "#a1a1aa" }}>
                  {bullet}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <section className="pv-container" style={{ marginTop: 48 }}>
        <SectionTitle title="Education" />
        <div style={{ border: "1px solid rgba(255,255,255,.1)", borderTop: "none" }}>
          {education.map((edu) => (
            <div key={edu.school} className="pv-edu-row">
              <div>
                <h3 className="mono text-sm font-bold" style={{ color: "#e4e4e7" }}>{edu.school}</h3>
                <p className="mono mt-1 text-xs" style={{ color: "#71717a" }}>{edu.degree}</p>
              </div>
              <span className="mono text-xs font-bold" style={{ color: "#a1a1aa" }}>{edu.duration}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= ACHIEVEMENTS ================= */}
      <section className="pv-container" style={{ marginTop: 48 }}>
        <SectionTitle title="Achievements" />
        <div style={{ border: "1px solid rgba(255,255,255,.1)", overflow: "hidden" }}>
          {achievements.map((achievement) => (
            <div key={achievement.number} className="pv-achieve-row">
              <span className="mono" style={{ fontSize: 10, color: "#52525b" }}>{achievement.number}</span>
              <div className="pv-achieve-icon">{achievement.icon}</div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="mono text-sm font-bold" style={{ color: "#e4e4e7" }}>{achievement.title}</h3>
                  <span className={`pv-badge mono ${achievement.badge === "WIN" ? "pv-badge-win" : "pv-badge-top"}`}>
                    ● {achievement.badge}
                  </span>
                </div>
                <p className="mono mt-2 text-xs" style={{ color: "#71717a" }}>&gt; {achievement.company}</p>
              </div>
              <div className="mt-3 text-left sm:mt-0 sm:text-right">
                {achievement.year && (
                  <div className="mono text-xs font-bold" style={{ color: "#a1a1aa" }}>{achievement.year}</div>
                )}
                {achievement.location && (
                  <div className="mono mt-1 flex items-center justify-start gap-1 sm:justify-end" style={{ fontSize: 10, color: "#52525b" }}>
                    <MapPin size={10} />
                    {achievement.location}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="pv-container" style={{ marginTop: 48, paddingBottom: 40 }}>
        <div className="pv-footer-box">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="mono text-xs" style={{ letterSpacing: ".3em", color: "#71717a" }}>
                ~/varshini <span style={{ color: "#34d399" }}>on main</span>
              </p>
              <h2 className="mt-2 font-bold" style={{ fontSize: 48, letterSpacing: "-0.02em", color: "#fff" }}>
                Varshini<span style={{ color: "#34d399" }}>.</span>{" "}
                <span style={{ color: "#71717a" }}>dev</span>
              </h2>
              <p className="mono mt-7 text-xs" style={{ color: "#71717a" }}>
                // © 2026 Varshini M L · All rights reserved
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <FooterButton icon={<Github size={15} />} text="GitHub" href={links.github} />
                <FooterButton icon={<Linkedin size={15} />} text="LinkedIn" href={links.linkedin} />
                <FooterButton icon={<Mail size={15} />} text="Email" href={links.mail} />
                <FooterButton icon={<Code2 size={15} />} text="LeetCode" href={links.leetcode} />
              </div>
            </div>

            <div className="text-left lg:text-right">
              <span className="pv-footer-badge">
                <span className="h-2 w-2 rounded-full" style={{ background: "#34d399" }} />
                open_to_build
              </span>
              <p className="mono mt-5 text-sm leading-6" style={{ color: "#71717a" }}>
                software engineer
                <br />
                AIML · Software · Cloud
              </p>
            </div>
          </div>
        </div>
      </footer>

      {activeDemo && (
        <div className="pv-modal" onClick={() => setActiveDemo(null)}>
          <div className="pv-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="pv-modal-head">
              <span className="mono text-sm font-bold" style={{ color: "#e4e4e7" }}>{activeDemo} — Demo</span>
              <button type="button" className="pv-modal-close" onClick={() => setActiveDemo(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <video
              key={activeDemo}
              src={demoVideos[activeDemo]}
              controls
              autoPlay
              playsInline
              style={{ width: "100%", display: "block", background: "#000" }}
            />
          </div>
        </div>
      )}
    </main>
  );
}

function SectionTitle({ title }) {
  return (
    <div style={{ border: "1px solid rgba(255,255,255,.1)", padding: "16px 24px" }}>
      <h2 className="pixel font-bold" style={{ fontSize: 20, color: "#e4e4e7", letterSpacing: ".02em" }}>{title}</h2>
    </div>
  );
}

function SocialButton({ icon, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="pv-social-btn grid h-10 w-10 place-items-center rounded-full"
      style={{ color: "#d4d4d8" }}
    >
      {icon}
    </a>
  );
}

function FooterButton({ icon, text, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mono pv-btn-ghost flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs"
      style={{ color: "#d4d4d8" }}
    >
      {icon}
      {text}
    </a>
  );
}

function TechPill({ name }) {
  return (
    <div className="pv-tech-pill">
      <span style={{ color: "#34d399" }}>{iconMap[name] || "✦"}</span>
      {name}
    </div>
  );
}
