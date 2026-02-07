import type { ReactNode, SVGProps } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'

import './App.css'

type Category = {
  title: string
  description: string
  countLabel: string
  icon: ReactNode
}

function HowItWorksPage() {
  const steps = [
    {
      title: 'Tell us what you need',
      description:
        'Pick a category and describe the job. Add location details and any photos so professionals can quote accurately.',
      icon: <IconSearch className="h-6 w-6" />,
    },
    {
      title: 'Compare trusted pros',
      description:
        'Browse verified tradesmen, ratings, and past work. Choose the right person for your budget and timeline.',
      icon: <IconUserCheck className="h-6 w-6" />,
    },
    {
      title: 'Chat and schedule',
      description:
        'Message professionals, ask questions, and confirm availability. Schedule a visit or remote consultation.',
      icon: <IconMessage className="h-6 w-6" />,
    },
    {
      title: 'Get it done and review',
      description:
        'After the job is completed, leave a review to help others find great tradesmen and keep quality high.',
      icon: <IconCheckCircle className="h-6 w-6" />,
    },
  ]

  return (
    <main className="px-4 py-14">
      <div className="mx-auto w-full xl:px-10">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-slate-900">How TradeHub Works</h1>
          <p className="mt-3 text-sm text-slate-500">
            Find the right professional in minutes — from posting your job to getting it completed.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {steps.map((s, idx) => (
            <div
              key={s.title}
              className="neon-teal-hover relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-slate-100" />
              <div className="relative flex items-start gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-sm">
                  {s.icon}
                </div>
                <div>
                  <div className="text-xs font-semibold text-teal-700">Step {idx + 1}</div>
                  <h3 className="mt-1 text-base font-extrabold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{s.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">Ready to find a tradesman?</h2>
              <p className="mt-2 text-sm text-slate-500">Browse categories and connect with a professional today.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <NavLink
                className="neon-orange-hover inline-flex items-center justify-center rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md active:translate-y-0"
                to="/categories"
              >
                Find Tradesmen
              </NavLink>
              <a
                className="neon-teal-hover inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0"
                href="#join"
              >
                Join as Tradesman
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
              <IconBadgeCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-sm font-extrabold text-slate-900">Verification & Ratings</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              We highlight verified profiles and real customer feedback so you can hire with confidence.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
              <IconCalendar className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-sm font-extrabold text-slate-900">Faster Scheduling</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Get responses quickly, compare options, and schedule a time that works for you.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
              <IconClock className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-sm font-extrabold text-slate-900">Transparent Quotes</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Share details once and receive quotes from professionals based on your job requirements.
            </p>
          </div>
        </div>

        <Footer />
      </div>
    </main>
  )
}

type Benefit = {
  title: string
  description: string
  icon: ReactNode
}

type FooterLinkGroup = {
  title: string
  links: { label: string; href: string }[]
}

function IconBolt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />
    </svg>
  )
}

function IconDroplet(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 2s6 6.5 6 12a6 6 0 0 1-12 0c0-5.5 6-12 6-12Z"
      />
    </svg>
  )
}

function IconWeld(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 3v7l4 2 4-2V3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 12v9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10" />
    </svg>
  )
}

function IconHammer(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 6 9 11" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 4 20 8l-2 2-4-4 2-2Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16 13 7l4 4-9 9H4v-4Z" />
    </svg>
  )
}

function IconBuilding(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 21V7a2 2 0 0 1 2-2h3v16" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 21V4a2 2 0 0 1 2-2h3v19" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 13h1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16h1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 8h1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 11h1" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 14h1" />
    </svg>
  )
}

function IconFence(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 21V3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 21V3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 21V3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M22 21V3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 7h20" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 17h20" />
    </svg>
  )
}

function IconShield(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 2 20 6v6c0 5-3.5 9.5-8 10-4.5-.5-8-5-8-10V6l8-4Z"
      />
    </svg>
  )
}

function IconMonitor(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v3" />
    </svg>
  )
}

function IconUserCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 20a6 6 0 0 1 12 0" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 9l1 1 3-3" />
    </svg>
  )
}

function IconBadgeCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 2 14.5 4.5 18 5l.5 3.5L21 12l-2.5 3.5L18 19l-3.5.5L12 22l-2.5-2.5L6 19l-.5-3.5L3 12l2.5-3.5L6 5l3.5-.5L12 2Z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="m9.5 12 1.7 1.7 3.8-3.8" />
    </svg>
  )
}

function IconClock(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
    </svg>
  )
}

function LogoMark() {
  return (
    <div className="inline-flex items-center gap-3">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 14c2.5 0 2.5-4 5-4s2.5 4 5 4 2.5-4 5-4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 20h12" />
        </svg>
      </span>
      <span className="text-lg font-semibold text-slate-900">TradeHub</span>
    </div>
  )
}

function IconSearch(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 18a8 8 0 1 1 5.3-14A8 8 0 0 1 10 18Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-4.35-4.35" />
    </svg>
  )
}

function IconMessage(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z" />
    </svg>
  )
}

function IconCalendar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 2v3M16 2v3" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 5h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
    </svg>
  )
}

function IconCheckCircle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m8.5 12 2.2 2.2 4.8-4.8" />
    </svg>
  )
}

function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full items-center justify-between px-4 py-4 xl:px-10">
        <NavLink to="/" className="rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/40">
          <LogoMark />
        </NavLink>

        <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
          <NavLink
            className={({ isActive }) =>
              `transition-colors hover:text-slate-900 ${isActive ? 'text-slate-900 font-semibold' : ''}`
            }
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `transition-colors hover:text-slate-900 ${isActive ? 'text-slate-900 font-semibold' : ''}`
            }
            to="/categories"
          >
            Find Tradesmen
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              `transition-colors hover:text-slate-900 ${isActive ? 'text-slate-900 font-semibold' : ''}`
            }
            to="/how-it-works"
          >
            How It Works
          </NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <a
            className="hidden text-sm font-semibold text-slate-700 transition-colors hover:text-slate-900 sm:inline-flex"
            href="#login"
          >
            Log In
          </a>
          <a
            className="neon-orange-hover inline-flex items-center justify-center rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md active:translate-y-0"
            href="#join"
          >
            Join as Tradesman
          </a>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  const groups: FooterLinkGroup[] = [
    {
      title: 'Quick Links',
      links: [
        { label: 'Find Tradesmen', href: '/categories' },
        { label: 'How It Works', href: '/how-it-works' },
      ],
    },
    {
      title: 'For Tradesmen',
      links: [
        { label: 'Join TradeHub', href: '#join' },
        { label: 'Subscription Plans', href: '#plans' },
      ],
    },
  ]

  return (
    <footer className="mt-16 bg-slate-900 px-4 py-16 text-slate-200">
      <div className="mx-auto w-full xl:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 2 3 14h8l-1 8 10-12h-8l1-8Z" />
                </svg>
              </span>
              <span className="text-lg font-semibold text-white">TradeHub</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              Connecting you with skilled tradesmen for home and business needs. Quality work, guaranteed.
            </p>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="text-sm font-semibold text-white">{g.title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <a className="transition-colors hover:text-white" href={l.href}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-sm font-semibold text-white">Contact Us</h4>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4h16v16H4z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4 6 8 6 8-6" />
                  </svg>
                </span>
                support@tradehub.com
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/5">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92V21a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 1 4.18 2 2 0 0 1 3 2h4.09a2 2 0 0 1 2 1.72c.12.84.3 1.66.54 2.46a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6 6l1.62-1.27a2 2 0 0 1 2.11-.45c.8.24 1.62.42 2.46.54A2 2 0 0 1 22 16.92Z" />
                  </svg>
                </span>
                +1 (555) 123-4567
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function HomePage() {
  const categories: Category[] = [
    {
      title: 'Electrical',
      description: 'Wiring, installations, repairs, and electrical inspections by certified…',
      countLabel: '156 Professionals',
      icon: <IconBolt className="h-5 w-5" />,
    },
    {
      title: 'Plumbing',
      description: 'Pipe repairs, installations, drain cleaning, and water heater services.',
      countLabel: '143 Professionals',
      icon: <IconDroplet className="h-5 w-5" />,
    },
    {
      title: 'Welding',
      description: 'Metal fabrication, repairs, custom welding, and structural work.',
      countLabel: '89 Professionals',
      icon: <IconWeld className="h-5 w-5" />,
    },
    {
      title: 'Carpentry',
      description: 'Custom furniture, cabinets, framing, and wood repairs.',
      countLabel: '127 Professionals',
      icon: <IconHammer className="h-5 w-5" />,
    },
    {
      title: 'Building & Construction',
      description: 'Home construction, renovations, extensions, and structural work.',
      countLabel: '198 Professionals',
      icon: <IconBuilding className="h-5 w-5" />,
    },
    {
      title: 'Fencing',
      description: 'Fence installation, repairs, gates, and boundary solutions.',
      countLabel: '67 Professionals',
      icon: <IconFence className="h-5 w-5" />,
    },
    {
      title: 'Home Security & Automation',
      description: 'Smart home systems, CCTV, alarms, and home automation.',
      countLabel: '112 Professionals',
      icon: <IconShield className="h-5 w-5" />,
    },
    {
      title: 'IT & Tech Services',
      description: 'Network setup, computer repairs, smart systems, and tech support.',
      countLabel: '94 Professionals',
      icon: <IconMonitor className="h-5 w-5" />,
    },
  ]

  const benefits: Benefit[] = [
    {
      title: 'Verified Professionals',
      description: 'All tradesmen are verified and reviewed by real customers.',
      icon: <IconUserCheck className="h-6 w-6" />,
    },
    {
      title: 'Quality Guaranteed',
      description: 'We ensure quality work with our satisfaction guarantee.',
      icon: <IconBadgeCheck className="h-6 w-6" />,
    },
    {
      title: 'Fast Response',
      description: 'Get quotes from professionals within hours, not days.',
      icon: <IconClock className="h-6 w-6" />,
    },
  ]

  return (
    <main>
      <section id="home" className="px-4 pt-6">
        <div className="mx-auto w-full overflow-hidden rounded-2xl bg-teal-700">
          <div className="relative">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=2000&q=80)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-teal-900/70 via-teal-800/50 to-transparent" />

            <div className="relative grid gap-10 px-6 py-14 md:grid-cols-2 md:px-10 md:py-16">
              <div className="max-w-xl">
                <h1 className="text-4xl font-extrabold leading-tight text-white md:text-5xl">
                  Find Trusted
                  <br />
                  Tradesmen
                  <br />
                  For Any Job
                </h1>
                <p className="mt-5 max-w-md text-sm leading-6 text-white/80">
                  Connect with skilled electricians, plumbers, carpenters, and more. Get quality work done by verified
                  professionals in your area.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <NavLink
                    className="neon-orange-hover inline-flex items-center justify-center rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-md active:translate-y-0"
                    to="/categories"
                  >
                    Find a Tradesman
                  </NavLink>
                  <a
                    className="neon-teal-hover inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/15 hover:shadow-md active:translate-y-0"
                    href="#join"
                  >
                    Join as Professional
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-white/85">
                  <div className="inline-flex items-center gap-2">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/15">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z" />
                      </svg>
                    </span>
                    1,000+ Verified Pros
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/15">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h18" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16h10" />
                      </svg>
                    </span>
                    50,000+ Jobs Completed
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-white/15">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m12 2 2.7 6.2 6.8.6-5.1 4.4 1.6 6.6L12 16.9 6 19.8l1.6-6.6L2.5 8.8l6.8-.6L12 2Z" />
                      </svg>
                    </span>
                    4.8 Average Rating
                  </div>
                </div>
              </div>

              <div className="hidden md:block" />
            </div>

            <div className="absolute bottom-0 left-0 right-0">
              <svg viewBox="0 0 1440 120" className="h-[70px] w-full" preserveAspectRatio="none">
                <path
                  d="M0,64L48,69.3C96,75,192,85,288,96C384,107,480,117,576,112C672,107,768,85,864,69.3C960,53,1056,43,1152,48C1248,53,1344,75,1392,85.3L1440,96L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16">
        <div className="mx-auto w-full xl:px-10">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-slate-900">Browse by Category</h2>
            <p className="mt-2 text-sm text-slate-500">Find the right professional for your specific needs</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <a
                key={cat.title}
                href="#"
                className="neon-teal-hover group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-lg"
              >
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-slate-100" />
                <div className="relative">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
                    {cat.icon}
                  </div>
                  <h3 className="mt-4 text-sm font-extrabold text-slate-900">{cat.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{cat.description}</p>
                  <span className="mt-4 inline-flex rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-teal-700">
                    {cat.countLabel}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="bg-slate-50 px-4 py-20">
        <div className="mx-auto w-full xl:px-10">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-slate-900">Why Choose TradeHub?</h2>
            <p className="mt-2 text-sm text-slate-500">We make finding quality tradesmen simple and reliable</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="neon-teal-hover relative overflow-hidden rounded-2xl border border-slate-200 bg-white px-8 py-10 text-center shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-sm">
                  {b.icon}
                </div>
                <h3 className="mt-5 text-sm font-extrabold text-slate-900">{b.title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function CategoriesPage() {
  const categories: Category[] = [
    {
      title: 'Electrical',
      description: 'Wiring, installations, repairs, and electrical inspections by certified…',
      countLabel: '156 Professionals',
      icon: <IconBolt className="h-5 w-5" />,
    },
    {
      title: 'Plumbing',
      description: 'Pipe repairs, installations, drain cleaning, and water heater services.',
      countLabel: '143 Professionals',
      icon: <IconDroplet className="h-5 w-5" />,
    },
    {
      title: 'Welding',
      description: 'Metal fabrication, repairs, custom welding, and structural work.',
      countLabel: '89 Professionals',
      icon: <IconWeld className="h-5 w-5" />,
    },
    {
      title: 'Carpentry',
      description: 'Custom furniture, cabinets, framing, and wood repairs.',
      countLabel: '127 Professionals',
      icon: <IconHammer className="h-5 w-5" />,
    },
    {
      title: 'Building & Construction',
      description: 'Home construction, renovations, extensions, and structural work.',
      countLabel: '198 Professionals',
      icon: <IconBuilding className="h-5 w-5" />,
    },
    {
      title: 'Fencing',
      description: 'Fence installation, repairs, gates, and boundary solutions.',
      countLabel: '67 Professionals',
      icon: <IconFence className="h-5 w-5" />,
    },
    {
      title: 'Home Security & Automation',
      description: 'Smart home systems, CCTV, alarms, and home automation.',
      countLabel: '112 Professionals',
      icon: <IconShield className="h-5 w-5" />,
    },
    {
      title: 'IT & Tech Services',
      description: 'Network setup, computer repairs, smart systems, and tech support.',
      countLabel: '94 Professionals',
      icon: <IconMonitor className="h-5 w-5" />,
    },
  ]

  return (
    <main className="px-4 py-14">
      <div className="mx-auto w-full xl:px-10">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-slate-900">What Do You Need Help With?</h1>
          <p className="mt-3 text-sm text-slate-500">Choose a category to find skilled professionals ready to help</p>
        </div>

        <div className="mx-auto mt-8 w-full max-w-lg">
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
              <IconSearch className="h-4 w-4" />
            </span>
            <input
              className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 shadow-sm outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
              placeholder="Search categories..."
              type="text"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <a
              key={cat.title}
              href="#"
              className="neon-teal-hover group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-lg"
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-slate-100" />
              <div className="relative">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
                  {cat.icon}
                </div>
                <h3 className="mt-4 text-sm font-extrabold text-slate-900">{cat.title}</h3>
                <p className="mt-2 text-xs leading-5 text-slate-500">{cat.description}</p>
                <span className="mt-4 inline-flex rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-teal-700">
                  {cat.countLabel}
                </span>
              </div>
            </a>
          ))}
        </div>

        <Footer />
      </div>
    </main>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <AppHeader />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
      </Routes>
    </div>
  )
}

export default App
