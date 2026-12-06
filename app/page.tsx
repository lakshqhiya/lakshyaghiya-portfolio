"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { NavBar } from "../components/NavBar";
import { ServiceCard } from "../components/ServiceCard";
import { SkillBadge } from "../components/SkillBadge";
import { TimelineItem } from "../components/TimelineItem";
import { WorkWithCard } from "../components/WorkWithCard";
import { ProjectCard, type Project } from "../components/ProjectCard";

const services = [
  {
    title: "AI Solutions",
    items: ["RAG systems", "AI assistants", "Document intelligence", "Workflow automation"],
  },
  {
    title: "Backend Engineering",
    items: [".NET", "Python", "APIs", "Distributed systems"],
  },
  {
    title: "Computer Vision",
    items: ["OCR", "Image processing", "Search systems", "Classification pipelines"],
  },
  {
    title: "Cloud Infrastructure",
    items: ["Azure", "Docker", "Kubernetes", "CI/CD"],
  },
];

// Keep numbers concrete (time saved, latency cut, docs processed) and drop any
// client detail you are not allowed to share. `link` is optional.
// The grid below adapts to 1, 2 or 3+ projects.
const projects: Project[] = [
  {
    title: "RAG Pipeline for Client Automation",
    context: "Freelance · 2025 – 2026",
    problem:
      "Clients needed AI automation that answers from their own documents and data, but the first version of the retrieval pipeline was too slow for production use.",
    solution:
      "Built Retrieval-Augmented Generation workflows end to end, from requirements and use-case design to delivery, then redesigned the pipeline with optimised retrieval steps and caching, served through backend services and REST APIs.",
    outcome: "Cut pipeline processing latency by 25% across production AI deployments.",
    tech: ["Python", "LLMs", "RAG", "LangChain", "REST APIs", "Azure"],
  },
];

const projectGridClass =
  projects.length === 1
    ? "max-w-3xl"
    : projects.length === 2
      ? "md:grid-cols-2"
      : "md:grid-cols-2 lg:grid-cols-3";

const timeline = [
  { company: "Deloitte USI", title: "Technology Intern", period: "Jan 2022 – May 2022" },
  { company: "Deloitte USI", title: "Advisory Analyst", period: "Jun 2022 – Dec 2024" },
  { company: "Microsoft", title: "Software Engineer", period: "Dec 2024 – Sep 2025" },
  { company: "Freelance AI Engineer", title: "Independent Consultant", period: "Nov 2025 – Aug 2026" },
  {
    company: "RWTH Aachen University",
    title: "M.Sc. Management and Engineering (MME-TIME)",
    period: "Oct 2026 – Mar 2028 (expected)",
  },
];

const skills = [
  "Python",
  "C#",
  ".NET",
  "Azure",
  "Docker",
  "Kubernetes",
  "Machine Learning",
  "RAG",
  "Distributed Systems",
  "SQL",
  "Git",
  "Power BI",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <NavBar />
      <main className="mx-auto max-w-7xl px-6 pb-24 pt-10">
        <motion.section
          id="home"
          initial={{ y: 16 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid gap-8 lg:grid-cols-[1.35fr_0.9fr] lg:items-start"
        >
          <div className="space-y-8">
            <div className="space-y-3 text-zinc-400">
              <p className="text-sm uppercase tracking-[0.32em] text-zinc-500">
                EX-MICROSOFT • EX-DELOITTE • AI ENGINEER
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Lakshya Ghiya
              </h1>
              <p className="text-lg text-zinc-400 sm:text-xl">
                I help startups and businesses build AI applications, automate workflows, and scale backend systems without growing engineering complexity.
              </p>
            </div>

            <div className="space-y-5 rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.18)] backdrop-blur-xl">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">Title</p>
                <h2 className="text-3xl font-semibold text-white">AI & Backend Engineer</h2>
                <p className="text-sm text-zinc-400">Ex-Microsoft | Ex-Deloitte</p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                >
                  Book a Consultation
                </a>
                <a
                  href="mailto:lakshghiya2001@gmail.com"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/5"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>

          <div className="relative mx-auto flex h-full items-center justify-center lg:mx-0 lg:justify-start lg:mt-8">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 via-white/5 to-transparent blur-2xl" />
            <div className="relative h-[min(260px,70vw)] w-[min(260px,70vw)] max-w-[260px] overflow-hidden rounded-full border border-white/10 bg-[#111111] shadow-[0_35px_80px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.14),_transparent_58%)]" />
              {imageError ? (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white/5 text-center text-sm font-semibold uppercase tracking-[0.24em] text-zinc-300">
                  Portrait unavailable
                </div>
              ) : (
                <Image
                  src="/profile.png"
                  alt="Lakshya Ghiya profile"
                  fill
                  preload
                  sizes="(max-width: 640px) 70vw, 260px"
                  className="translate-y-[8%] object-cover object-top"
                  onError={() => setImageError(true)}
                />
              )}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="mt-24 rounded-3xl border border-white/10 bg-white/5 p-10"
        >
          <div className="max-w-3xl space-y-5">
            <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">About</p>
            <h2 className="text-3xl font-semibold text-white">Professional summary</h2>
            <p className="text-base leading-8 text-zinc-300 sm:text-lg">
              I am a software engineer with experience across enterprise consulting, large-scale backend systems, cloud infrastructure, and artificial intelligence. My background combines consulting experience at Deloitte, engineering experience at Microsoft Bing Visual Search, and freelance AI development work.
            </p>
          </div>
        </motion.section>

        <motion.section
          id="services"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="mt-24"
        >
          <div className="flex flex-col gap-4 sm:items-start">
            <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">Services</p>
            <h2 className="text-3xl font-semibold text-white">What I can do for your business</h2>
            <p className="max-w-2xl text-base text-zinc-400 sm:text-lg">
              Consulting and delivery for AI systems, backend architecture, computer vision pipelines, and cloud-native infrastructure.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.title} title={service.title} items={service.items} />
            ))}
          </div>
        </motion.section>

        <motion.section
          id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="mt-24"
        >
          <div className="flex flex-col gap-4 sm:items-start">
            <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">Projects</p>
            <h2 className="text-3xl font-semibold text-white">Selected work</h2>
            <p className="max-w-2xl text-base text-zinc-400 sm:text-lg">
              Systems I have designed and shipped, and what they changed for the people using them.
            </p>
          </div>

          <div className={`mt-10 grid gap-6 ${projectGridClass}`}>
            {projects.map((project, i) => (
              <ProjectCard key={`${project.title}-${i}`} {...project} />
            ))}
          </div>
        </motion.section>

        <motion.section
          id="who"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.18, ease: "easeOut" }}
          className="mt-24"
        >
          <div className="flex flex-col gap-4 sm:items-start">
            <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">Who I Work With</p>
            <h2 className="text-3xl font-semibold text-white">Trusted by teams driving meaningful change</h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <WorkWithCard
              title="Startups Building AI Products"
              description="Helping early-stage teams launch intelligent products and accelerate time to market."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 16.5V8.5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z" />
                  <path d="M16 8.5 12 12.5 8 8.5" />
                  <path d="M12 12.5v5" />
                </svg>
              }
            />
            <WorkWithCard
              title="Businesses Automating Manual Workflows"
              description="Designing workflow automation and intelligent process systems with enterprise-grade reliability."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M4 7h16" />
                  <path d="M4 12h10" />
                  <path d="M4 17h16" />
                  <path d="M18 6l3 3-3 3" />
                  <path d="M18 12l3 3-3 3" />
                </svg>
              }
            />
            <WorkWithCard
              title="Organizations Modernizing Backend Systems"
              description="Modernizing legacy and scaling backend systems with resilient, maintainable architecture." 
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 10h14" />
                  <path d="M5 14h14" />
                  <path d="M8 6v12" />
                  <path d="M16 6v12" />
                </svg>
              }
            />
            <WorkWithCard
              title="Teams Adopting Cloud-Native Infrastructure"
              description="Implementing secure, scalable cloud platforms with containerization and orchestration best practices."
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 10a6 6 0 0 1 11.9-1" />
                  <path d="M6 14a6 6 0 0 0 11.9 1" />
                  <path d="M18 12h2" />
                  <path d="M4 12H2" />
                </svg>
              }
            />
          </div>
        </motion.section>

        <motion.section
          id="experience"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mt-24 rounded-3xl border border-white/10 bg-white/5 p-10"
        >
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">Experience</p>
            <h2 className="text-3xl font-semibold text-white">Experience &amp; education</h2>
          </div>
          <div className="mt-10 space-y-8 border-l border-white/10 pl-8">
            {timeline.map((item) => (
              <TimelineItem
                key={`${item.company}-${item.period}`}
                company={item.company}
                title={item.title}
                period={item.period}
              />
            ))}
          </div>
        </motion.section>

        <motion.section
          id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="mt-24"
        >
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">Skills</p>
            <h2 className="text-3xl font-semibold text-white">Capabilities</h2>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <SkillBadge key={skill} label={skill} />
            ))}
          </div>
        </motion.section>

        <motion.section
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="mt-24 rounded-3xl border border-white/10 bg-white/5 p-10"
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.28em] text-zinc-500">Contact</p>
              <h2 className="text-3xl font-semibold text-white">Let&apos;s Build Something Together</h2>
              <p className="max-w-2xl text-base leading-8 text-zinc-400 sm:text-lg">
                Looking for AI automation, backend engineering, cloud architecture, or intelligent systems development?
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:lakshghiya2001@gmail.com"
                className="inline-flex w-full items-center justify-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/lakshya-ghiya-598113198"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full border border-white/10 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/5"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="mt-24 border-t border-white/10 bg-[#0A0A0A] px-6 py-10 text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2 text-center sm:text-left">
            <p className="text-lg font-semibold text-white">Lakshya Ghiya</p>
            <p>AI Engineer | Backend Systems | Cloud Infrastructure</p>
            <p className="text-sm text-zinc-500">Aachen, Germany</p>
          </div>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center">
            <a href="https://www.linkedin.com/in/lakshya-ghiya-598113198" target="_blank" rel="noreferrer" className="text-sm text-zinc-400 transition hover:text-white">
              LinkedIn
            </a>
            <span className="hidden h-4 w-px bg-white/10 sm:inline-block" />
            <a href="https://github.com/lakshyaghiya" target="_blank" rel="noreferrer" className="text-sm text-zinc-400 transition hover:text-white">
              GitHub
            </a>
            <span className="hidden h-4 w-px bg-white/10 sm:inline-block" />
            <a href="mailto:lakshghiya2001@gmail.com" className="text-sm text-zinc-400 transition hover:text-white">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
