import { useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Layers3,
  Smartphone,
  Sparkles,
} from "lucide-react";
import React from "react";
const skills = [
  { name: "React", detail: "Component-driven UI", level: "Frontend" },
  { name: "JavaScript", detail: "Interactive experiences", level: "Language" },
  { name: "Next.js", detail: "Modern React framework", level: "Framework" },
  { name: "Tailwind CSS", detail: "Utility-first styling", level: "Styling" },
  { name: "HTML5", detail: "Semantic structure", level: "Web" },
  { name: "CSS3", detail: "Responsive layouts", level: "Styling" },
  { name: "Node.js", detail: "Server-side development", level: "Backend" },
  { name: "Express.js", detail: "REST API development", level: "Backend" },
  { name: "MongoDB", detail: "NoSQL database management", level: "Database" },
];

const projects = [
  {
    number: "01",
    name: "Talkify",
    type: "Real-time Video Calling Application",
    description:
      "A real-time video calling application that enables users to connect and communicate seamlessly through live video and audio calls. Built with Socket.IO for real-time communication, React.js for an interactive frontend, and Node.js for backend functionality, providing a smooth and responsive calling experience.",
    stack: ["React.js", "Node.js", "Socket.IO", "Tailwind CSS"],
    href: "https://talkify-fe.vercel.app/",
    tone: "from-lime-300/20 via-emerald-500/5 to-transparent",
    mark: "01",
  },
  ,
  {
    number: "02",
    name: "Acad Manager",
    type: "Education Management Platform",
    description:
      "An academic management platform designed to simplify educational administration by managing students, teachers, and courses in one place. It helps streamline academic workflows, organize student and teacher information, manage course details, and provide an efficient experience for educational institutions.",
    stack: ["React.js", "Node.js", "Tailwind CSS"],
    href: "https://acad-manager-client.vercel.app/",
    tone: "from-sky-400/20 via-indigo-500/5 to-transparent",
    mark: "02",
  },
];

function SectionLabel({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.22em] text-lime-300">
      <span className="h-px w-7 bg-lime-300" />
      {children}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-zinc-100 selection:bg-lime-300 selection:text-zinc-950">
      <div className="pointer-events-none fixed inset-0 -z-0 bg-grid opacity-[.22]" />
      <header className="sticky top-0 z-50 border-b border-white/[.07] bg-ink/80 backdrop-blur-xl">
        <nav
          className="section-wrap flex h-[76px] items-center justify-between"
          aria-label="Main navigation"
        >
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-tight"
            onClick={closeMenu}
          >
            AA<span className="text-lime-300">.</span>
          </a>
          <div className="hidden items-center gap-8 md:flex">
            {nav.map(([label, href]) => (
              <a
                key={label}
                className="text-sm text-zinc-400 transition hover:text-white"
                href={href}
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full border border-lime-300/40 px-5 py-2.5 text-sm font-semibold text-lime-200 transition hover:bg-lime-300 hover:text-zinc-950"
            >
              Let's talk <ArrowUpRight className="ml-1 inline h-4 w-4" />
            </a>
          </div>
          <button
            className="rounded-lg border border-white/10 p-2 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
        {menuOpen && (
          <div className="border-t border-white/10 bg-ink px-6 py-5 md:hidden">
            {nav.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className="block py-3 text-zinc-300"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10">
        <section
          id="home"
          className="section-wrap relative flex min-h-[calc(100svh-76px)] items-center py-24 md:py-28"
        >
          <div className="pointer-events-none absolute -right-48 top-16 h-[520px] w-[520px] rounded-full bg-lime-300/[.07] blur-[110px]" />
          <div className="relative max-w-4xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/[.06] px-4 py-2 text-sm text-lime-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-300 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-300" />
              </span>
              Available for opportunities
            </div>
            <p className="mb-4 font-medium tracking-wide text-zinc-400">
              HELLO, I'M ASHUTOSH ANTHWAL
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[1.08] tracking-[-.055em] sm:text-6xl md:text-8xl">
              I build digital
              <br />
              <span className="text-gradient">experiences</span>
              <span className="text-lime-300">.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400 md:text-xl">
              I'm a{" "}
              <span className="font-semibold text-zinc-100">
                Frontend Developer
              </span>{" "}
              who enjoys turning ideas into clean, responsive, and engaging web
              experiences with React and modern web technologies.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full bg-lime-300 px-6 py-3.5 font-semibold text-zinc-950 transition hover:-translate-y-1 hover:bg-lime-200"
              >
                Explore my work{" "}
                <ArrowDownRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:translate-y-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-semibold text-white transition hover:border-lime-300/60 hover:text-lime-200"
              >
                Get in touch <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-20 flex items-center gap-6 text-sm text-zinc-500">
              <span className="h-px w-12 bg-zinc-700" />
              Scroll to explore <ArrowDown className="h-4 w-4 animate-bounce" />
            </div>
          </div>
          <div className="absolute bottom-24 right-8 hidden h-52 w-52 items-center justify-center rounded-full border border-white/[.08] lg:flex">
            <div className="absolute inset-3 rounded-full border border-dashed border-lime-300/30 animate-[spin_35s_linear_infinite]" />
            <div className="text-center">
              <Code2 className="mx-auto mb-2 h-8 w-8 text-lime-300" />
              <span className="font-display text-2xl font-bold">
                AA<span className="text-lime-300">.</span>
              </span>
              <p className="mt-1 text-[10px] uppercase tracking-[.2em] text-zinc-500">
                Design · Develop
              </p>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="border-y border-white/[.07] bg-white/[.02] py-24 md:py-32"
        >
          <div className="section-wrap grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-20">
            <div>
              <SectionLabel>01 / About me</SectionLabel>
              <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Curious mind.
                <br />
                <span className="text-zinc-500">Thoughtful code.</span>
              </h2>
            </div>
            <div className="max-w-2xl">
              <p className="text-xl leading-9 text-zinc-200">
                I’m Ashutosh, a frontend developer passionate about building for
                the web.
              </p>
              <p className="mt-5 leading-8 text-zinc-400">
                I enjoy crafting interfaces that feel simple, fast, and
                intuitive. I work with React, JavaScript, Next.js, and Tailwind
                CSS to bring ideas to life. I’m always learning, experimenting,
                and looking for opportunities to grow through meaningful
                projects.
              </p>
              <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/[.08] bg-white/[.025] p-5">
                  <Code2 className="mb-4 h-5 w-5 text-lime-300" />
                  <p className="font-semibold">Clean code</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Built to be understood
                  </p>
                </div>
                <div className="rounded-2xl border border-white/[.08] bg-white/[.025] p-5">
                  <Smartphone className="mb-4 h-5 w-5 text-lime-300" />
                  <p className="font-semibold">Responsive</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Made for every screen
                  </p>
                </div>
                <div className="col-span-2 rounded-2xl border border-white/[.08] bg-white/[.025] p-5 sm:col-span-1">
                  <Sparkles className="mb-4 h-5 w-5 text-lime-300" />
                  <p className="font-semibold">Always learning</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Better with every build
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-wrap py-24 md:py-32">
          <SectionLabel>02 / My toolkit</SectionLabel>
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Skills & technologies<span className="text-lime-300">.</span>
            </h2>
            <p className="max-w-sm leading-7 text-zinc-500">
              The tools I use to turn ideas into polished, reliable digital
              experiences.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, i) => (
              <div
                key={skill.name}
                className="group rounded-2xl border border-white/[.08] bg-panel/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-lime-300/40"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="font-display text-xs text-zinc-600">
                    0{i + 1}
                  </span>
                  <span className="rounded-full bg-white/[.05] px-3 py-1 text-[10px] uppercase tracking-wider text-zinc-500">
                    {skill.level}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold transition group-hover:text-lime-200">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm text-zinc-500">{skill.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="projects"
          className="border-y border-white/[.07] bg-white/[.02] py-24 md:py-32"
        >
          <div className="section-wrap">
            <SectionLabel>03 / Selected work</SectionLabel>
            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                Things I've built<span className="text-lime-300">.</span>
              </h2>
              <a
                href="https://github.com/ashutoshanthwal23"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-lime-200 hover:text-lime-100"
              >
                More on GitHub <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.number}
                  className="group overflow-hidden rounded-2xl border border-white/[.08] bg-panel transition duration-300 hover:-translate-y-1 hover:border-white/20"
                >
                  <div
                    className={`relative flex aspect-[1.55] items-center justify-center overflow-hidden bg-gradient-to-br ${project.tone}`}
                  >
                    <div className="absolute inset-0 bg-grid opacity-50" />
                    <span className="relative font-display text-8xl font-bold tracking-tighter text-white/[.10] transition duration-500 group-hover:scale-110">
                      {project.mark}
                    </span>
                    <div className="absolute bottom-5 left-5 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-zinc-300 backdrop-blur">
                      {project.type}
                    </div>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.name} on GitHub`}
                      className="absolute right-5 top-5 rounded-full border border-white/15 bg-black/30 p-3 text-white backdrop-blur transition hover:bg-lime-300 hover:text-zinc-950"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                  <div className="p-6">
                    <div className="mb-3 text-xs tracking-widest text-zinc-600">
                      PROJECT {project.number}
                    </div>
                    <h3 className="font-display text-xl font-semibold">
                      {project.name}
                    </h3>
                    <p className="mt-3 min-h-[76px] text-sm leading-6 text-zinc-500">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-wrap py-24 md:py-32">
          <div className="relative overflow-hidden rounded-3xl border border-lime-300/20 bg-gradient-to-br from-lime-300/[.10] via-panel to-panel p-8 sm:p-12 md:p-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lime-300/[.10] blur-[90px]" />
            <div className="relative max-w-3xl">
              <SectionLabel>04 / Get in touch</SectionLabel>
              <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                Have an idea?
                <br />
                <span className="text-lime-200">Let's build it.</span>
              </h2>
              <p className="mt-6 max-w-xl leading-8 text-zinc-400">
                I'm open to conversations, collaborations, and exciting frontend
                opportunities. Have something in mind? I'd love to hear about
                it.
              </p>
              <a
                href="mailto:ashutoshanthwal47@gmail.com?subject=Let's%20work%20together"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-lime-300 px-6 py-4 font-semibold text-zinc-950 transition hover:-translate-y-1 hover:bg-lime-200"
              >
                Say hello <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[.07]">
        <div className="section-wrap flex flex-col items-center justify-between gap-5 py-8 text-sm text-zinc-500 sm:flex-row">
          <a
            href="#home"
            className="font-display text-lg font-bold text-zinc-200"
          >
            AA<span className="text-lime-300">.</span>
          </a>
          <p>
            Designed & built by Ashutosh Anthwal · © {new Date().getFullYear()}
          </p>
          <div className="flex items-center gap-4">
            <a
              aria-label="GitHub"
              href="https://github.com/ashutoshanthwal23"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-lime-200"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              aria-label="LinkedIn"
              href="https://www.linkedin.com/in/ashutoshanthwal/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-lime-200"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              aria-label="Email"
              href="mailto:ashutoshanthwal47@gmail.com"
              className="transition hover:text-lime-200"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-2 rounded-full border border-white/10 p-2 transition hover:border-lime-300/50 hover:text-lime-200"
            >
              <ArrowRight className="h-4 w-4 -rotate-45" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
