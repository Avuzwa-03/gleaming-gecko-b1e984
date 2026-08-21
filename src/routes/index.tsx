import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  Sparkles,
  Cloud,
  Workflow,
  Bot,
  Mail,
  Linkedin,
  FileText,
  ArrowRight,
  Search,
  Lightbulb,
  Hammer,
  Wrench,
  GraduationCap,
  CheckCircle2,
  Clock,
  Building2,
  Send,
} from 'lucide-react'
import { Nav } from '@/components/nav'
import { Reveal } from '@/components/reveal'
import { NetworkVisual } from '@/components/network-visual'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <Hero />
      <About />
      <Snapshot />
      <Skills />
      <FeaturedProject />
      <Certifications />
      <Education />
      <Journey />
      <WhyAI />
      <CareerInterests />
      <ProfessionalValue />
      <Contact />
      <Footer />
    </div>
  )
}

/* ---------------------------------- Hero --------------------------------- */

function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#0F172A] pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#2A7F8E]/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#C9A227]/5 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-[#2A7F8E] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9A227]" />
            Emerging AI Professional
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
            Bridging Business &amp; Emerging Technology.
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-xl mb-2">
            Emerging AI professional with a background in Real Estate,
            developing practical capabilities in artificial intelligence,
            automation, and cloud computing to build solutions where business
            and technology meet.
          </p>
          <p className="text-white font-semibold mt-6">Avuzwa Sidliki</p>
          <p className="text-white/60 text-sm mb-8">
            Emerging AI Professional | AI &amp; Automation | Cloud Computing
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#2A7F8E] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#246e7b]"
            >
              View My Projects
              <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Let's Connect
            </a>
          </div>
          <a
            href="#cv-placeholder"
            className="inline-flex items-center gap-1.5 mt-6 text-sm font-medium text-[#C9A227]/90 hover:text-[#C9A227] transition-colors"
          >
            <FileText size={15} />
            Download CV
          </a>
        </div>

        <div className="relative">
          <NetworkVisual className="w-full h-auto max-w-md mx-auto lg:ml-auto" />
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------- About --------------------------------- */

function About() {
  const journey = [
    'Real Estate',
    'Business Understanding',
    'AI',
    'Automation',
    'Cloud',
    'Emerging Technology',
  ]

  return (
    <section id="about" className="py-24 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-[#2A7F8E] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            About
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-8">
            About Me
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-12">
          <Reveal className="lg:col-span-3" delay={80}>
            <div className="space-y-5 text-[#2D3748] leading-relaxed text-[15px] sm:text-base">
              <p>
                I hold a National Diploma in Real Estate from Cape Peninsula
                University of Technology (CPUT), completed in 2025, which gave
                me a solid grounding in business environments, property
                analysis, research and stakeholder engagement.
              </p>
              <p>
                I'm now expanding that foundation into technology. I'm
                currently enrolled in the AI Accelerated Programme at
                CAPACITI, where I'm building hands-on experience with
                generative AI, automation, and AI-powered tools. I've
                completed a Google AI certification, and I'm working through
                the AWS Certified Cloud Practitioner course on Coursera to
                strengthen my cloud computing foundations.
              </p>
              <p>
                My approach to learning is practical — I build small,
                real solutions to understand how AI and automation can
                genuinely improve the way businesses operate, rather than
                only studying the theory.
              </p>
            </div>

            <p className="mt-8 text-lg font-semibold text-[#0F172A] border-l-2 border-[#C9A227] pl-4">
              "I believe technology becomes most valuable when it solves
              real-world problems."
            </p>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={160}>
            <div className="bg-[#F4F6F8] rounded-2xl p-6 sm:p-8 h-full">
              <p className="text-sm font-semibold text-[#0F172A] mb-6">
                My Career Journey
              </p>
              <div className="flex flex-col gap-0">
                {journey.map((step, i) => (
                  <div key={step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span
                        className={cn(
                          'h-3 w-3 rounded-full shrink-0',
                          i === journey.length - 1
                            ? 'bg-[#C9A227]'
                            : 'bg-[#2A7F8E]',
                        )}
                      />
                      {i !== journey.length - 1 && (
                        <span className="w-px flex-1 bg-[#2A7F8E]/25 my-1" />
                      )}
                    </div>
                    <p
                      className={cn(
                        'text-sm sm:text-[15px] pb-6',
                        i === journey.length - 1
                          ? 'font-semibold text-[#0F172A]'
                          : 'text-[#2D3748]',
                      )}
                    >
                      {step}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------- Snapshot -------------------------------- */

function Snapshot() {
  const items = [
    {
      num: '01',
      title: 'AI Accelerated Programme',
      subtitle: 'CAPACITI',
      icon: Bot,
    },
    {
      num: '02',
      title: 'Google AI Certification',
      subtitle: 'Completed',
      icon: CheckCircle2,
    },
    {
      num: '03',
      title: 'AWS Cloud Practitioner',
      subtitle: 'In Progress',
      icon: Cloud,
    },
    {
      num: '04',
      title: 'AI Project',
      subtitle: 'AI Productivity Assistant',
      icon: Sparkles,
    },
  ]

  return (
    <section className="py-16 sm:py-20 bg-[#F4F6F8]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <div className="bg-white rounded-xl p-6 h-full shadow-sm border border-black/5 hover:shadow-md hover:-translate-y-0.5 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-extrabold text-[#C9A227]/80">
                    {item.num}
                  </span>
                  <item.icon size={20} className="text-[#2A7F8E]" />
                </div>
                <p className="font-semibold text-[#0F172A] leading-snug">
                  {item.title}
                </p>
                <p className="text-sm text-[#2D3748]/70 mt-1">
                  {item.subtitle}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------- Skills -------------------------------- */

function Skills() {
  const categories = [
    {
      title: 'Artificial Intelligence',
      skills: [
        'Generative AI',
        'AI Tools',
        'Prompt Engineering',
        'AI Applications',
        'AI Productivity Solutions',
      ],
    },
    {
      title: 'Automation & Digital',
      skills: [
        'AI Automation',
        'Business Process Automation',
        'Digital Transformation',
        'Productivity Solutions',
        'No-Code / Low-Code Development',
      ],
    },
    {
      title: 'Cloud',
      skills: [
        'AWS Cloud Fundamentals (in progress)',
        'Cloud Computing Fundamentals (in progress)',
      ],
    },
    {
      title: 'Business',
      skills: [
        'Business Analysis',
        'Research',
        'Problem Solving',
        'Stakeholder Engagement',
        'Commercial Awareness',
      ],
    },
  ]

  return (
    <section id="skills" className="py-24 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-[#2A7F8E] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-14">
            Skills &amp; Technologies
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-8">
          {categories.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 90}>
              <div className="bg-[#F4F6F8] rounded-2xl p-7 h-full">
                <h3 className="font-bold text-[#0F172A] mb-5">{cat.title}</h3>
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm font-medium text-[#1B2A4A] bg-white border border-[#2A7F8E]/20 rounded-full px-4 py-1.5"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------- Featured Project ---------------------------- */

function FeaturedProject() {
  const features = [
    {
      icon: Mail,
      title: 'AI Email Generation',
      desc: 'Generate professional workplace emails.',
    },
    {
      icon: Workflow,
      title: 'Task Planning',
      desc: 'Organize and structure daily tasks.',
    },
    {
      icon: FileText,
      title: 'Meeting Summaries',
      desc: 'Summarize meeting minutes and key information.',
    },
    {
      icon: Search,
      title: 'AI Research',
      desc: 'Research and summarize topics efficiently.',
    },
  ]

  const process = [
    {
      num: '01',
      title: 'Identify',
      icon: Search,
      desc: 'Identified repetitive workplace tasks that consume employee time.',
    },
    {
      num: '02',
      title: 'Ideate',
      icon: Lightbulb,
      desc: 'Developed an AI-powered productivity solution.',
    },
    {
      num: '03',
      title: 'Build',
      icon: Hammer,
      desc: 'Built the first version using Lovable and AI-assisted development.',
    },
    {
      num: '04',
      title: 'Refine',
      icon: Wrench,
      desc: 'Iterated on the product through prompting, testing, and refinement.',
    },
    {
      num: '05',
      title: 'Learn',
      icon: GraduationCap,
      desc: 'Developed practical experience with AI tools, prompt engineering, product thinking, and no-code development.',
    },
  ]

  const projectSkills = [
    'Generative AI',
    'Prompt Engineering',
    'AI Applications',
    'No-Code Development',
    'Product Thinking',
    'Problem Solving',
    'Business Automation',
    'Productivity Solutions',
  ]

  return (
    <section id="projects" className="py-24 sm:py-28 bg-[#0F172A]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-[#2A7F8E] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Featured Project
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3">
            AI Productivity Assistant
          </h2>
          <p className="text-white/60 text-lg mb-12">
            AI-powered workplace productivity solution
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <Reveal>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-7 h-full">
              <p className="text-[#C9A227] text-xs font-semibold tracking-wider uppercase mb-3">
                The Problem
              </p>
              <p className="text-white/75 leading-relaxed">
                Employees spend valuable time on repetitive administrative and
                knowledge-work tasks such as writing emails, organizing tasks,
                summarizing meetings, and conducting basic research.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-7 h-full">
              <p className="text-[#2A7F8E] text-xs font-semibold tracking-wider uppercase mb-3">
                The Solution
              </p>
              <p className="text-white/75 leading-relaxed">
                I developed an AI Productivity Assistant using Lovable to
                explore how AI can reduce repetitive work and help employees
                manage their time more effectively.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <p className="text-white font-semibold mb-6">Features</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 90}>
              <div className="bg-white rounded-xl p-6 h-full hover:-translate-y-0.5 transition-transform">
                <f.icon size={22} className="text-[#2A7F8E] mb-4" />
                <p className="font-semibold text-[#0F172A] mb-1.5">
                  {f.title}
                </p>
                <p className="text-sm text-[#2D3748]/70 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="text-white font-semibold mb-8">Project Process</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 mb-16">
          {process.map((step, i) => (
            <Reveal key={step.title} delay={i * 90}>
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold text-[#C9A227]">
                    {step.num}
                  </span>
                  <step.icon size={16} className="text-[#2A7F8E]" />
                </div>
                <p className="font-semibold text-white mb-1.5">
                  {step.title}
                </p>
                <p className="text-sm text-white/60 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="flex flex-wrap gap-2.5 mb-10">
            {projectSkills.map((skill) => (
              <span
                key={skill}
                className="text-sm font-medium text-white/85 bg-white/5 border border-white/15 rounded-full px-4 py-1.5"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              disabled
              title="Add a project link to activate"
              className="inline-flex items-center gap-2 rounded-md bg-white/10 border border-white/15 px-6 py-3 text-sm font-semibold text-white/50 cursor-not-allowed"
            >
              View Project
            </button>
            <button
              disabled
              title="Add a live demo link to activate"
              className="inline-flex items-center gap-2 rounded-md bg-white/10 border border-white/15 px-6 py-3 text-sm font-semibold text-white/50 cursor-not-allowed"
            >
              View Live Demo
            </button>
            <button
              disabled
              title="Add a case study link to activate"
              className="inline-flex items-center gap-2 rounded-md bg-white/10 border border-white/15 px-6 py-3 text-sm font-semibold text-white/50 cursor-not-allowed"
            >
              View Case Study
            </button>
          </div>
          <p className="text-white/40 text-xs mt-3">
            Links will activate once project URLs are available.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------ Certifications ----------------------------- */

function Certifications() {
  return (
    <section id="certifications" className="py-24 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-[#2A7F8E] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-14">
            Certifications
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-8">
          <Reveal>
            <div className="rounded-2xl border border-black/5 bg-[#F4F6F8] p-8 h-full">
              <div className="flex items-center justify-between mb-5">
                <Bot size={24} className="text-[#2A7F8E]" />
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#2A7F8E] rounded-full px-3 py-1">
                  <CheckCircle2 size={12} />
                  Completed
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                Google AI Certification
              </h3>
              <p className="text-[#2D3748]/75 leading-relaxed text-[15px]">
                Demonstrates foundational knowledge and practical
                understanding of artificial intelligence and its
                applications.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-2xl border border-[#C9A227]/30 bg-[#F4F6F8] p-8 h-full">
              <div className="flex items-center justify-between mb-5">
                <Cloud size={24} className="text-[#2A7F8E]" />
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F172A] bg-[#C9A227] rounded-full px-3 py-1">
                  <Clock size={12} />
                  In Progress
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                AWS Certified Cloud Practitioner
              </h3>
              <p className="text-[#2D3748]/75 leading-relaxed text-[15px]">
                Currently developing foundational knowledge of AWS cloud
                concepts, services, security, architecture, and cloud
                economics — via Coursera.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------- Education -------------------------------- */

function Education() {
  const exposures = [
    'Real estate',
    'Business environments',
    'Property analysis',
    'Research',
    'Communication',
    'Stakeholder engagement',
    'Problem-solving',
    'Commercial awareness',
  ]

  return (
    <section id="education" className="py-24 sm:py-28 bg-[#F4F6F8]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-[#2A7F8E] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Foundation
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-14">
            Education
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-10">
          <Reveal className="lg:col-span-3">
            <div className="bg-white rounded-2xl p-8 border border-black/5 h-full">
              <div className="flex items-start gap-4 mb-6">
                <div className="h-11 w-11 rounded-lg bg-[#1B2A4A] flex items-center justify-center shrink-0">
                  <Building2 size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A] leading-snug">
                    Cape Peninsula University of Technology
                  </h3>
                  <p className="text-[#2A7F8E] font-medium">
                    National Diploma in Real Estate
                  </p>
                  <p className="text-sm text-[#2D3748]/60">2025</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {exposures.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-medium text-[#1B2A4A] bg-[#F4F6F8] rounded-full px-3 py-1.5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-2" delay={120}>
            <div className="bg-[#0F172A] rounded-2xl p-8 h-full flex flex-col justify-center">
              <p className="text-[#C9A227] text-xs font-semibold tracking-wider uppercase mb-3">
                From Real Estate to Technology
              </p>
              <p className="text-white/75 leading-relaxed text-[15px]">
                My real estate background gives me business and industry
                understanding that I'm now combining with AI and cloud
                technology — not abandoning one path for another, but
                expanding my professional capabilities across both.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------- Journey --------------------------------- */

function Journey() {
  const milestones = [
    {
      year: '2025',
      title: 'National Diploma in Real Estate',
      org: 'Cape Peninsula University of Technology',
    },
    {
      year: '2026',
      title: 'AI Accelerated Programme',
      org: 'CAPACITI',
    },
    {
      year: '2026',
      title: 'Google AI Certification',
      org: 'Completed',
    },
    {
      year: '2026',
      title: 'AI Productivity Assistant',
      org: 'First AI project',
    },
    {
      year: '2026',
      title: 'AWS Cloud Practitioner',
      org: 'Currently pursuing',
    },
    {
      year: 'Next',
      title: 'AI & Technology Career',
      org: '',
      isNext: true,
    },
  ]

  return (
    <section id="journey" className="py-24 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-[#2A7F8E] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Timeline
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-14">
            Career Journey
          </h2>
        </Reveal>

        <div className="relative">
          <div className="hidden lg:block absolute top-3 left-0 right-0 h-px bg-[#2A7F8E]/20" />
          <div className="grid lg:grid-cols-6 gap-8 lg:gap-4">
            {milestones.map((m, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="relative">
                  <div className="flex lg:flex-col items-start lg:items-start gap-4 lg:gap-0">
                    <span
                      className={cn(
                        'relative z-10 h-3 w-3 rounded-full shrink-0 lg:mb-5',
                        m.isNext ? 'bg-[#C9A227]' : 'bg-[#2A7F8E]',
                      )}
                    />
                    <div>
                      <p
                        className={cn(
                          'text-xs font-bold tracking-wider uppercase mb-1',
                          m.isNext ? 'text-[#C9A227]' : 'text-[#2A7F8E]',
                        )}
                      >
                        {m.year}
                      </p>
                      <p className="font-semibold text-[#0F172A] leading-snug">
                        {m.title}
                      </p>
                      {m.org && (
                        <p className="text-sm text-[#2D3748]/60 mt-0.5">
                          {m.org}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------- Why AI ----------------------------------- */

function WhyAI() {
  return (
    <section className="py-24 sm:py-28 bg-[#1B2A4A]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <p className="text-[#C9A227] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Motivation
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
            Why I'm Building in AI
          </h2>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            I'm drawn to AI because of its potential to transform how
            businesses operate — automating repetitive processes, improving
            productivity, and creating new, more efficient ways to solve
            everyday problems. Coming from a business background, I see AI
            not as a purely technical field, but as a practical tool for
            making organizations work better.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ------------------------------ Career Interests ------------------------------ */

function CareerInterests() {
  const interests = [
    'Artificial Intelligence',
    'AI Automation',
    'Generative AI',
    'Cloud Computing',
    'Digital Transformation',
    'AI + Business',
    'AI Solutions',
    'PropTech',
    'Business Process Automation',
  ]

  return (
    <section className="py-24 sm:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-[#2A7F8E] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Direction
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-8">
            Where I'm Heading
          </h2>
          <div className="flex flex-wrap gap-2.5 mb-10">
            {interests.map((item) => (
              <span
                key={item}
                className="text-sm font-medium text-[#1B2A4A] bg-[#F4F6F8] border border-[#2A7F8E]/15 rounded-full px-4 py-1.5"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="bg-[#F4F6F8] rounded-2xl p-6 sm:p-8 border-l-4 border-[#C9A227]">
            <p className="font-semibold text-[#0F172A]">
              Currently seeking: AI internships, graduate opportunities,
              junior technology roles and opportunities to gain practical
              experience.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------- Professional Value ------------------------------ */

function ProfessionalValue() {
  const cards = [
    {
      title: 'Business Understanding',
      desc: 'Background in Real Estate provides exposure to commercial environments, clients, stakeholders, research and problem-solving.',
      icon: Building2,
    },
    {
      title: 'Technology Growth',
      desc: 'Developing practical capabilities in AI, automation, cloud computing and digital solutions.',
      icon: Sparkles,
    },
    {
      title: 'Builder Mindset',
      desc: 'Already applying what I learn by building practical AI-powered solutions.',
      icon: Hammer,
    },
  ]

  return (
    <section className="py-24 sm:py-28 bg-[#F4F6F8]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <p className="text-[#2A7F8E] text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Value
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-14">
            Professional Value
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 100}>
              <div className="bg-white rounded-2xl p-8 h-full border border-black/5">
                <div className="h-11 w-11 rounded-lg bg-[#0F172A] flex items-center justify-center mb-6">
                  <card.icon size={20} className="text-[#2A7F8E]" />
                </div>
                <h3 className="font-bold text-[#0F172A] mb-3">
                  {card.title}
                </h3>
                <p className="text-[#2D3748]/75 leading-relaxed text-[15px]">
                  {card.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------- Contact ---------------------------------- */

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section id="contact" className="py-24 sm:py-28 bg-[#0F172A]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5">
            Let's Build the Future of Work
          </h2>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            I'm open to connecting with recruiters, technology professionals,
            mentors, innovators and organizations working at the intersection
            of AI, business and emerging technology.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <a
              href="#linkedin-placeholder"
              title="Add your LinkedIn profile URL to activate"
              className="inline-flex items-center gap-2 rounded-md bg-[#2A7F8E] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#246e7b] transition-colors"
            >
              <Linkedin size={16} />
              Connect on LinkedIn
            </a>
            <a
              href="#email-placeholder"
              title="Add your email address to activate"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <Mail size={16} />
              Email Me
            </a>
            <a
              href="#cv-placeholder"
              title="Add your CV link to activate"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <FileText size={16} />
              View My CV
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="bg-white rounded-2xl p-7 sm:p-10 text-left max-w-xl mx-auto">
            {submitted ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 bg-[#2A7F8E]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-7 h-7 text-[#2A7F8E]" />
                </div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                  Message sent
                </h3>
                <p className="text-[#2D3748]/70">
                  Thanks for reaching out — I'll get back to you as soon as
                  possible.
                </p>
              </div>
            ) : (
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={(e) => {
                  e.preventDefault()
                  const form = e.currentTarget
                  const formData = new FormData(form)
                  fetch('/contact.html', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: new URLSearchParams(
                      formData as unknown as Record<string, string>,
                    ).toString(),
                  }).then(() => setSubmitted(true))
                }}
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p hidden>
                  <label>
                    Don't fill this out:
                    <input name="bot-field" />
                  </label>
                </p>

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-[#2D3748] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 border border-black/10 rounded-lg focus:ring-2 focus:ring-[#2A7F8E] focus:border-[#2A7F8E] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[#2D3748] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    className="w-full px-4 py-2.5 border border-black/10 rounded-lg focus:ring-2 focus:ring-[#2A7F8E] focus:border-[#2A7F8E] outline-none transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-[#2D3748] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Your message..."
                    className="w-full px-4 py-2.5 border border-black/10 rounded-lg focus:ring-2 focus:ring-[#2A7F8E] focus:border-[#2A7F8E] outline-none transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#0F172A] text-white rounded-lg hover:bg-[#1B2A4A] transition-colors font-semibold"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------------------------------- Footer ------------------------------------ */

function Footer() {
  const links = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'education', label: 'Education' },
    { id: 'journey', label: 'Journey' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <footer className="bg-[#0F172A] border-t border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 mb-8">
          <div>
            <p className="text-white font-bold text-lg">Avuzwa Sidliki</p>
            <p className="text-white/50 text-sm mt-1">
              Emerging AI Professional | AI &amp; Automation | Cloud Computing
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#linkedin-placeholder"
              title="Add your LinkedIn profile URL"
              aria-label="LinkedIn"
              className="h-9 w-9 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="#email-placeholder"
              title="Add your email address"
              aria-label="Email"
              className="h-9 w-9 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 mb-8">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm text-white/50 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-white/35 text-xs border-t border-white/10 pt-6">
          © 2026 Avuzwa Sidliki. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
