import { useMemo, useState } from 'react';
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { getCountries, getCountryCallingCode } from 'libphonenumber-js';
import { parsePhoneNumberFromString } from 'libphonenumber-js/max';
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  ExternalLink,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Rocket,
  Send,
  Smartphone,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';

const navItems = ['Home', 'About', 'Skills', 'Services', 'Projects', 'Experience', 'Why Hire Me', 'Contact'];

const roles = ['Flutter Developer', 'FullStack Developer', 'Mobile App Developer', 'Website Developer'];

const skills = [
  'Flutter',
  'React.js',
  'HTML',
  'CSS',
  'Bootstrap',
  'JavaScript',
  'Node.js basic',
  'MongoDB',
  'SQL',
  'Dart',
  'Python',
  'Git',
  'API Integration',
];

const services = [
  ['Flutter Mobile App Development', Smartphone],
  ['Website Development', Code2],
  ['Admin Panel Development', Layers3],
  ['API Integration', Zap],
  ['Backend Connectivity', Globe2],
  ['Database Integration', BriefcaseBusiness],
  ['Play Store Release Support', Rocket],
  ['Website Redesign', Sparkles],
  ['Freelance Project Support', BadgeCheck],
];

const projects = [
  {
    title: 'EDLive School App',
    category: 'Mobile App',
    type: 'Flutter App',
    description: 'A school-focused mobile product currently in the testing process, built for Student, Teacher, and Parent users with separate login credentials, dedicated screens, connected workflows, and reliable app structure.',
    tags: ['Flutter', 'Dart', 'Node Js', 'API', 'PostgreSQL', 'Testing'],
  },
  {
    title: 'EDLive School Website',
    category: 'Website',
    type: 'Admin Panel',
    description: 'A school admin website prepared for administrator use, with an Admin Panel for managing school workflows, user data, and connected app operations.',
    tags: ['Website', 'React Js', 'Tailwind CSS', 'Node Js', 'API', 'PostgreSQL'],
  },
  {
    title: 'OneGox App',
    category: 'Mobile App',
    type: 'Flutter App',
    description: 'A marketplace app where farmers can post vegetables for sale, and traders and people can view and buy those products through a practical mobile flow.',
    tags: ['Flutter', 'Dart', 'Mobile UI', 'Node Js', 'API', 'MongoDB'],
    link: 'https://play.google.com/store/apps/details?id=com.onegoxindia.onegox&hl=en',
  },
  {
    title: 'OneGox Web Application',
    category: 'Website',
    type: 'Admin Panel',
    description: 'An admin panel website for managing OneGox marketplace operations, vegetable sale posts, users, and business-ready product workflows.',
    tags: ['React.js', 'TypeScript', 'API', 'Web', 'MongoDB'],
    link: 'https://onegox.in/',
  },
  {
    title: "PET'S App",
    category: 'Mobile App',
    type: 'Flutter App',
    description: 'A pet-focused mobile app currently in the testing process, where people can buy and sell pets through data-driven features and polished user journeys.',
    tags: ['Flutter', 'MongoDB', 'Testing'],
  },
  {
    title: 'Navigators Academy',
    category: 'Website',
    type: 'Live Website',
    description: 'An IT training academy website for Data Science, AI, and Full Stack coaching, helping students choose the right course, learn job-ready skills, and move toward IT job opportunities.',
    tags: ['Website', 'Data Science', 'AI', 'Full Stack', 'Job Coaching'],
    link: 'https://navigatorsacademy.net',
  },
];

const pricing = [
  ['Custom Build', 'For websites, apps, admin panels, and larger project builds', ['Multi-page builds', 'Responsive design', 'Contact and API integration']],
  ['Product Sprint', 'For apps, admin panels, and serious MVP flows', ['Flutter or React build', 'API connectivity', 'Database integration']],
  ['Freelance Partner', 'For ongoing support across client projects', ['Feature delivery', 'Bug fixing', 'Release support']],
];

const projectTypeOptions = ['Flutter Mobile App', 'Website Development', 'Admin Panel', 'API / Backend Integration'];

const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });
const phoneCountries = getCountries()
  .map((code) => ({
    code,
    name: countryNames.of(code) || code,
    dialCode: `+${getCountryCallingCode(code)}`,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

function sectionId(item) {
  return item.toLowerCase().replace(/\s+/g, '-');
}

function WhatsAppIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="currentColor">
      <path d="M16.02 3.2A12.72 12.72 0 0 0 5.1 22.46L3.6 28.8l6.48-1.48A12.7 12.7 0 1 0 16.02 3.2Zm0 22.98a10.3 10.3 0 0 1-5.24-1.44l-.38-.22-3.86.88.9-3.76-.25-.39a10.29 10.29 0 1 1 8.83 4.93Zm5.7-7.72c-.31-.16-1.85-.91-2.14-1.02-.29-.1-.5-.16-.71.16-.21.31-.82 1.02-1 1.23-.18.21-.37.24-.68.08-.31-.16-1.31-.48-2.5-1.54-.92-.82-1.55-1.84-1.73-2.15-.18-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.34-.25-.61-.51-.53-.71-.54h-.61c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.62 0 1.55 1.13 3.05 1.29 3.26.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.76.24 1.44.2 1.98.12.6-.09 1.85-.76 2.11-1.49.26-.73.26-1.36.18-1.49-.08-.13-.29-.21-.6-.37Z" />
    </svg>
  );
}

function SectionHeader({ eyebrow, title, copy }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.35 }}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-orange">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{title}</h2>
      {copy && <p className="mt-5 text-base leading-8 text-gray-400 sm:text-lg">{copy}</p>}
    </motion.div>
  );
}

function MagneticButton({ href, children, variant = 'primary' }) {
  const base =
    'group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition duration-300 focus:outline-none focus:ring-2 focus:ring-orange/70';
  const styles =
    variant === 'primary'
      ? 'bg-orange text-ink shadow-glow hover:bg-white'
      : 'border border-white/15 bg-panel text-white hover:border-orange/60 hover:bg-orange/10';
  return (
    <motion.a href={href} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }} className={`${base} ${styles}`}>
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </motion.a>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-50 px-0 py-0 sm:px-4 sm:py-4"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-none border-b border-white/10 bg-ink/90 px-3 py-2.5 shadow-card backdrop-blur-2xl sm:rounded-full sm:border sm:border-white/10 sm:bg-ink/80 sm:px-4 sm:py-3">
        <a href="#home" className="flex min-w-0 items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange text-xs font-black text-ink shadow-glow">SSR</span>
          <span className="min-w-0">
            <span className="block truncate font-display text-sm font-bold leading-5 text-white sm:hidden">Sathiya Santhosh Raj</span>
            <span className="block truncate text-[11px] font-semibold leading-4 text-orange sm:hidden">Mobile & Web Developer</span>
            <span className="hidden font-display text-sm font-bold text-white sm:block">Sathiya Santhosh Raj</span>
          </span>
        </a>
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${sectionId(item)}`}
              className="rounded-full border border-transparent px-4 py-2 text-sm font-medium text-gray-400 transition hover:border-orange/35 hover:bg-orange/10 hover:text-orange hover:shadow-[0_0_22px_rgba(255,122,0,0.18)]"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="https://wa.me/918072411545"
            aria-label="Chat on WhatsApp"
            className="hidden items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-white md:inline-flex"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp
          </a>
          <button
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-orange/25 bg-orange/10 text-orange transition hover:bg-orange hover:text-ink lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/95 p-4 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 p-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-orange text-xs font-black text-ink">SSR</span>
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold text-white">Sathiya Santhosh Raj</p>
                  <p className="truncate text-xs font-semibold text-orange">Freelance App & Web Developer</p>
                </div>
              </div>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/10 bg-ink/80 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a
                href="tel:+918072411545"
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4 text-orange" />
                Call
              </a>
              <a
                href="https://wa.me/918072411545"
                className="flex items-center justify-center gap-2 rounded-2xl bg-orange px-4 py-3 text-sm font-bold text-ink"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
            <div className="mt-5 grid gap-3">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${sectionId(item)}`}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-lg font-semibold"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function Hero() {
  return (
    <section id="home" className="section-anchor relative overflow-hidden px-4 pb-20 pt-32 sm:pt-40">
      <div className="aurora absolute inset-0 -z-10 opacity-80" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-panel px-4 py-2 text-sm text-gray-400 backdrop-blur">
            <Sparkles className="h-4 w-4 text-orange" />
            Available for Fiverr, Upwork, and freelance projects
          </div>
          <h1 className="text-balance font-display text-5xl font-extrabold leading-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I'm Sathiya Santhosh Raj
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400 sm:text-xl">
            I build modern mobile apps, websites, admin panels, and backend-connected digital products.
          </p>
          <div className="mt-7 h-9 overflow-hidden text-lg font-bold text-orange sm:text-xl">
            <motion.div
              animate={{ y: roles.map((_, index) => `-${index * 2.25}rem`) }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            >
              {roles.map((role) => (
                <div key={role} className="h-9">
                  {role}
                </div>
              ))}
            </motion.div>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <MagneticButton href="#contact">Hire Me</MagneticButton>
            <MagneticButton href="#projects" variant="secondary">
              View Projects
            </MagneticButton>
            <MagneticButton href="#contact" variant="secondary">
              Contact Me
            </MagneticButton>
          </div>
          <div className="mt-10 grid max-w-md grid-cols-2 gap-3">
            {[
              ['Present', 'Developer'],
              ['India', 'Remote Ready'],
            ].map(([value, label]) => (
              <div key={label} className="glass rounded-2xl p-4">
                <div className="font-display text-2xl font-bold text-white">{value}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-gray-400">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-orange/10 blur-3xl" />
          <div className="glass relative overflow-hidden rounded-[2rem] p-3">
            <img
              // src="/hero-workspace.png"
              src="/developer1.jpg"
              alt="Premium developer workspace with app and web interface concepts"
              className="aspect-[4/5] w-full rounded-[1.5rem] object-cover saturate-[0.65] sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <div className="pointer-events-none absolute inset-3 rounded-[1.5rem] bg-orange/20 mix-blend-color" />
            <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-white/12 bg-ink/65 p-4 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-gray-400">Next product sprint</p>
                  <p className="font-display text-xl font-bold text-white">App + Website + Backend</p>
                </div>
                <div className="grid h-12 w-12 place-items-center rounded-full bg-orange text-ink">
                  <Rocket className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-anchor px-4 py-20">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="glass rounded-[2rem] p-8">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-orange">About</p>
          <h2 className="mt-5 font-display text-4xl font-bold">Developer with a product-first mindset.</h2>
          <p className="mt-5 leading-8 text-gray-400">
            Based in Tenkasi, Tamil Nadu, India, I help clients turn ideas into practical digital products that look sharp,
            load cleanly, and connect properly to real business workflows.
          </p>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ['Mobile Apps', 'Flutter builds with polished UI and connected features.'],
            ['Web Experiences', 'Websites and dashboards built for conversion.'],
            ['Backend Ready', 'API, database, and admin panel integration support.'],
          ].map(([title, copy], index) => (
            <motion.div
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass rounded-[2rem] p-7"
            >
              <div className="mb-8 grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-orange">
                <ChevronRight className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-gray-400">{copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-anchor overflow-hidden px-4 py-20">
      <SectionHeader eyebrow="Skills" title="A practical stack for client-ready products." copy="From mobile UI to database-backed workflows, the toolkit is focused on shipping useful software." />
      <div className="mx-auto max-w-7xl overflow-hidden rounded-full border border-white/10 bg-white/5 py-4">
        <div className="marquee flex w-max gap-3 px-3">
          {[...skills, ...skills].map((skill, index) => (
            <span key={`${skill}-${index}`} className="rounded-full border border-white/10 bg-ink/60 px-5 py-3 text-sm font-semibold text-white">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section-anchor px-4 py-20">
      <SectionHeader eyebrow="Services" title="Freelance services shaped around outcomes." copy="Clear scopes, modern UI, connected systems, and release support for fast-moving clients." />
      <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(([service, Icon], index) => (
          <motion.div
            key={service}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            transition={{ delay: index * 0.03 }}
            className="glass group rounded-[1.75rem] p-6"
          >
            <div className="mb-7 flex items-center justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-orange/10 text-orange">
                <Icon className="h-5 w-5" />
              </div>
            </div>
            <h3 className="font-display text-xl font-bold text-white">{service}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const categories = ['All', ...new Set(projects.map((project) => project.category))];
  const [active, setActive] = useState('All');
  const [toast, setToast] = useState('');
  const [toastTimer, setToastTimer] = useState(null);
  const visibleProjects = useMemo(
    () => (active === 'All' ? projects : projects.filter((project) => project.category === active)),
    [active],
  );
  const testingMessage = 'This project is not launched yet. It is currently in the testing process.';

  function showTestingMessage() {
    setToast(testingMessage);
    window.clearTimeout(toastTimer);
    setToastTimer(window.setTimeout(() => setToast(''), 3200));
  }

  return (
    <section id="projects" className="section-anchor px-4 py-20">
      <SectionHeader eyebrow="Projects" title="Selected work with product energy." copy="A focused set of app, web, and education projects designed to show delivery range." />
      <div className="mx-auto mb-8 flex max-w-7xl flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${active === category ? 'bg-orange text-ink' : 'border border-white/10 bg-white/5 text-gray-400 hover:bg-orange/10 hover:text-white'
              }`}
          >
            {category}
          </button>
        ))}
      </div>
      <motion.div layout className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
        <AnimatePresence>
          {visibleProjects.map((project) => (
            <motion.article
              layout
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ y: -6 }}
              className="glass rounded-[2rem] p-6"
            >
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-orange">{project.type}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">{project.title}</h3>
                </div>
                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-orange transition hover:bg-orange hover:text-ink"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={showTestingMessage}
                    aria-label={`${project.title} launch status`}
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-orange transition hover:bg-orange hover:text-ink"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </button>
                )}
              </div>
              <p className="leading-7 text-gray-400">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-400">
                    {tag}
                  </span>
                ))}
              </div>
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange">
                  Visit project <ArrowRight className="h-4 w-4" />
                </a>
              )}
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {toast && (
          <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4">
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              className="w-full max-w-md rounded-2xl border border-orange/30 bg-ink/95 px-5 py-4 text-center text-sm font-semibold leading-6 text-white shadow-2xl shadow-orange/10 backdrop-blur"
            >
              {toast}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-anchor px-4 py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeader eyebrow="Experience" title="Building real products at VISKEZ." />
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="glass rounded-[2rem] p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-orange">Software Developer - Present</p>
              <h3 className="mt-2 font-display text-3xl font-bold">VISKEZ</h3>
              <p className="mt-4 max-w-2xl leading-8 text-gray-400">
                Working across app interfaces, web screens, integration tasks, and practical client-facing software delivery.
              </p>
            </div>
            <div className="rounded-full border border-orange/30 bg-orange/10 px-5 py-3 text-sm font-bold text-orange">Present</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WhyHireMe() {
  const reasons = ['Clear communication', 'Modern UI execution', 'Mobile and web coverage', 'API and database understanding', 'Freelance-friendly delivery', 'Launch support mindset'];
  return (
    <section id="why-hire-me" className="section-anchor px-4 py-20">
      <SectionHeader eyebrow="Why Hire Me" title="A dependable builder for client work." copy="The goal is simple: make your idea feel premium, work smoothly, and move toward launch." />
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-2">
        <div className="glass rounded-[2rem] p-8">
          <h3 className="font-display text-3xl font-bold">Built for founders, agencies, and freelance clients.</h3>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div key={reason} className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                <Check className="h-5 w-5 text-orange" />
                <span className="font-semibold text-white">{reason}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-5">
          {pricing.map(([title, copy, items]) => (
            <motion.div key={title} whileHover={{ x: 6 }} className="glass rounded-[1.75rem] p-6">
              <h3 className="font-display text-2xl font-bold">{title}</h3>
              <p className="mt-2 text-gray-400">{copy}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {items.map((item) => (
                  <span key={item} className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-semibold text-gray-400">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    'Great communication and clean delivery.',
    'The app flow was polished and practical.',
    'Reliable support from concept to launch.',
    'Delivered the website changes quickly and clearly.',
    'The mobile UI looked professional on every screen.',
    'Good backend integration support and fast updates.',
  ];

  return (
    <section className="px-4 py-20">
      <SectionHeader eyebrow="Testimonials" title="Client feedback space, ready for real reviews." copy="Add Fiverr, Upwork, or direct client testimonials here as the portfolio grows." />
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {reviews.map((quote, index) => (
          <motion.div key={quote} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="glass rounded-[1.75rem] p-6">
            <div className="mb-5 flex gap-1 text-orange">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star key={starIndex} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="leading-7 text-gray-400">"{quote}"</p>
            <p className="mt-6 text-sm font-semibold text-gray-400">Client Review Placeholder {index + 1}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('');
  const [projectTypeMenuOpen, setProjectTypeMenuOpen] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState('IN');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [phoneError, setPhoneError] = useState('');
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [countryMenuOpen, setCountryMenuOpen] = useState(false);
  const projectTypeRef = useRef(null);
  const countryRef = useRef(null);
  const selectedCountry = phoneCountries.find((country) => country.code === selectedCountryCode) || phoneCountries[0];
  const maxNationalDigits = Math.max(4, 15 - selectedCountry.dialCode.replace('+', '').length);
  const filteredProjectTypeOptions = projectTypeOptions.filter((option) => option.toLowerCase().includes(projectType.toLowerCase()));

  useEffect(() => {
    function closeDropdownsOnOutsideClick(event) {
      if (!projectTypeRef.current?.contains(event.target)) {
        setProjectTypeMenuOpen(false);
      }

      if (!countryRef.current?.contains(event.target)) {
        setCountryMenuOpen(false);
      }
    }

    document.addEventListener('pointerdown', closeDropdownsOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeDropdownsOnOutsideClick);
  }, []);

  function isValidMobileNumber(value) {
    const parsedPhoneNumber = parsePhoneNumberFromString(value, selectedCountry.code);
    const phoneType = parsedPhoneNumber?.getType();
    return Boolean(
      parsedPhoneNumber?.isValid() &&
      (phoneType === 'MOBILE' || phoneType === 'FIXED_LINE_OR_MOBILE' || phoneType === undefined),
    );
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  async function handleContactSubmit(event) {
    event.preventDefault();
    setSubmitStatus({ type: '', message: '' });
    const nextErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedProjectType = projectType.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email.';
    } else if (!isValidEmail(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!trimmedProjectType) {
      nextErrors.projectType = 'Please enter or select a project type.';
    }

    if (!phoneNumber.trim()) {
      setPhoneError('Please enter your mobile number.');
    } else if (!isValidMobileNumber(phoneNumber)) {
      setPhoneError(`Please enter a valid ${selectedCountry.name} mobile number.`);
    } else {
      setPhoneError('');
    }

    setFieldErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || !phoneNumber.trim() || !isValidMobileNumber(phoneNumber)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(import.meta.env.VITE_CONTACT_API_URL || 'http://localhost:4000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          projectType: trimmedProjectType,
          countryCode: selectedCountry.code,
          dialCode: selectedCountry.dialCode,
          phoneNumber,
          message: trimmedMessage,
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || 'Unable to send enquiry. Please try again.');
      }

      setName('');
      setEmail('');
      setMessage('');
      setFieldErrors({});
      setPhoneError('');
      setProjectType('');
      setProjectTypeMenuOpen(false);
      setPhoneNumber('');
      setCountryMenuOpen(false);
      setSubmitStatus({ type: 'success', message: 'Your enquiry has been sent successfully.' });
    } catch (error) {
      setSubmitStatus({ type: 'error', message: error.message || 'Unable to send enquiry. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section-anchor px-4 py-20">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-orange">Contact</p>
          <h2 className="mt-5 font-display text-4xl font-bold sm:text-5xl">Let's build your next digital product.</h2>
          <p className="mt-5 leading-8 text-gray-400">
            Share the project type, mobile number, and the outcome you want. I'll help shape it into a clean build plan.
          </p>
          <div className="mt-8 grid gap-4">
            <a href="mailto:santhoseraj37@gmail.com" className="glass flex items-center gap-4 rounded-2xl p-4">
              <Mail className="h-5 w-5 text-orange" />
              <span>santhoseraj37@gmail.com</span>
            </a>
            <a href="tel:+918072411545" className="glass flex items-center gap-4 rounded-2xl p-4">
              <Phone className="h-5 w-5 text-orange" />
              <span>+91 80724 11545</span>
            </a>
            <a href="https://www.linkedin.com/in/santhosh-raj-s-915b91344/?isSelfProfile=false" target="_blank" rel="noreferrer" className="glass flex items-center gap-4 rounded-2xl p-4">
              <Linkedin className="h-5 w-5 text-orange" />
              <span>LinkedIn Profile</span>
            </a>
          </div>
        </motion.div>
        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          onSubmit={handleContactSubmit}
          className="glass rounded-[1.5rem] p-4 sm:rounded-[2rem] sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <input
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  if (fieldErrors.name) setFieldErrors((errors) => ({ ...errors, name: '' }));
                }}
                className={`min-h-12 w-full rounded-2xl border bg-panel px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-orange sm:py-4 sm:text-base ${fieldErrors.name ? 'border-red-400' : 'border-white/10'
                  }`}
                placeholder="Name"
              />
              {fieldErrors.name && <p className="mt-2 px-1 text-sm font-medium text-red-400">{fieldErrors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (fieldErrors.email) setFieldErrors((errors) => ({ ...errors, email: '' }));
                }}
                className={`min-h-12 w-full rounded-2xl border bg-panel px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-orange sm:py-4 sm:text-base ${fieldErrors.email ? 'border-red-400' : 'border-white/10'
                  }`}
                placeholder="Email"
              />
              {fieldErrors.email && <p className="mt-2 px-1 text-sm font-medium text-red-400">{fieldErrors.email}</p>}
            </div>
            <div
              ref={projectTypeRef}
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setProjectTypeMenuOpen(false);
                }
              }}
            >
              <div
                className={`flex min-h-12 overflow-hidden rounded-2xl border bg-panel transition focus-within:border-orange ${fieldErrors.projectType ? 'border-red-400' : 'border-white/10'
                  }`}
              >
                <input
                  value={projectType}
                  onChange={(event) => {
                    setProjectType(event.target.value);
                    setProjectTypeMenuOpen(true);
                    setCountryMenuOpen(false);
                    if (fieldErrors.projectType) setFieldErrors((errors) => ({ ...errors, projectType: '' }));
                  }}
                  onFocus={() => {
                    setProjectTypeMenuOpen(true);
                    setCountryMenuOpen(false);
                  }}
                  className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm outline-none placeholder:text-gray-400 sm:py-4 sm:text-base"
                  placeholder="Project Type"
                />
                <button
                  type="button"
                  aria-label="Choose project type"
                  aria-expanded={projectTypeMenuOpen}
                  onClick={() => {
                    setProjectTypeMenuOpen((open) => !open);
                    setCountryMenuOpen(false);
                  }}
                  className="grid w-12 shrink-0 place-items-center border-l border-white/10 text-gray-400 transition hover:bg-orange/10 hover:text-orange"
                >
                  <ChevronRight className={`h-4 w-4 transition ${projectTypeMenuOpen ? 'rotate-90 text-orange' : ''}`} />
                </button>
              </div>
              <AnimatePresence>
                {projectTypeMenuOpen && (!projectType.trim() || filteredProjectTypeOptions.length > 0) && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-30 overflow-hidden rounded-2xl border border-orange/30 bg-ink p-2 shadow-2xl shadow-orange/10"
                  >
                    {(projectType.trim() ? filteredProjectTypeOptions : projectTypeOptions).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => {
                          setProjectType(option);
                          if (fieldErrors.projectType) setFieldErrors((errors) => ({ ...errors, projectType: '' }));
                          setProjectTypeMenuOpen(false);
                        }}
                        className={`w-full rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${option === projectType ? 'bg-orange text-ink' : 'text-white hover:bg-white/10'
                          }`}
                      >
                        {option}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              {fieldErrors.projectType && <p className="mt-2 px-1 text-sm font-medium text-red-400">{fieldErrors.projectType}</p>}
            </div>
            <div
              ref={countryRef}
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setCountryMenuOpen(false);
                }
              }}
            >
              <div
                className={`grid min-h-12 grid-cols-[6rem_minmax(0,1fr)] overflow-hidden rounded-2xl border bg-panel transition focus-within:border-orange min-[430px]:grid-cols-[6.75rem_minmax(0,1fr)] sm:flex ${phoneError ? 'border-red-400' : 'border-white/10'
                  }`}
              >
                <button
                  type="button"
                  aria-label="Choose country"
                  aria-expanded={countryMenuOpen}
                  onClick={() => {
                    setCountryMenuOpen((open) => !open);
                    setProjectTypeMenuOpen(false);
                  }}
                  className="flex min-w-0 items-center justify-between gap-1 border-r border-white/10 bg-ink/50 px-2.5 py-3.5 text-left text-xs font-semibold text-white transition hover:bg-orange/10 sm:w-28 sm:px-3 sm:py-4 sm:text-sm"
                >
                  <span className="truncate">
                    {selectedCountry.code} {selectedCountry.dialCode}
                  </span>
                  <ChevronRight className={`h-4 w-4 shrink-0 transition ${countryMenuOpen ? 'rotate-90 text-orange' : 'text-gray-400'}`} />
                </button>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={phoneNumber}
                  maxLength={maxNationalDigits}
                  onFocus={() => {
                    setProjectTypeMenuOpen(false);
                    setCountryMenuOpen(false);
                  }}
                  onChange={(event) => {
                    setPhoneNumber(event.target.value.replace(/\D/g, '').slice(0, maxNationalDigits));
                    if (phoneError) setPhoneError('');
                  }}
                  className="min-w-0 bg-transparent px-3 py-3.5 text-sm outline-none placeholder:text-gray-400 sm:flex-1 sm:px-4 sm:py-4 sm:text-base"
                  placeholder="Mobile number"
                />
              </div>
              <AnimatePresence>
                {countryMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-30 max-h-64 overflow-y-auto rounded-2xl border border-orange/30 bg-ink p-2 shadow-2xl shadow-orange/10 sm:max-h-72"
                  >
                    {phoneCountries.map((country) => (
                      <button
                        key={country.code}
                        type="button"
                        onClick={() => {
                          setSelectedCountryCode(country.code);
                          setPhoneNumber('');
                          setPhoneError('');
                          setCountryMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition sm:text-sm ${country.code === selectedCountryCode ? 'bg-orange text-ink' : 'text-white hover:bg-white/10'
                          }`}
                      >
                        <span className="min-w-0 truncate font-semibold">{country.name}</span>
                        <span className="shrink-0 font-bold">{country.dialCode}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              {phoneError && <p className="mt-2 px-1 text-sm font-medium text-red-400">{phoneError}</p>}
            </div>
          </div>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="mt-4 min-h-32 w-full rounded-2xl border border-white/10 bg-panel px-4 py-3.5 text-sm outline-none transition placeholder:text-gray-400 focus:border-orange sm:min-h-40 sm:py-4 sm:text-base"
            placeholder="Message"
          />
          {submitStatus.message && (
            <p className={`mt-4 rounded-2xl px-4 py-3 text-sm font-semibold ${submitStatus.type === 'success' ? 'bg-green-500/10 text-green-300' : 'bg-red-500/10 text-red-300'}`}>
              {submitStatus.message}
            </p>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-orange px-5 py-3.5 text-sm font-bold text-ink transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-70 sm:px-6 sm:py-4 sm:text-base"
          >
            {isSubmitting ? 'Sending...' : 'Send Project Enquiry'} <Send className="h-4 w-4" />
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-gray-400 md:flex-row md:items-center md:justify-between">
        {/* <p>(c) 2026 Sathiya Santhosh Raj. Premium freelance software portfolio.</p> */}
        <div className="flex flex-wrap gap-4">
          <a href="mailto:santhoseraj37@gmail.com" className="hover:text-orange">
            Email
          </a>
          <a href="https://www.linkedin.com/in/santhosh-raj-s-915b91344/?isSelfProfile=false" target="_blank" rel="noreferrer" className="hover:text-orange">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Projects />
      <Experience />
      <WhyHireMe />
      <Testimonials />
      <Contact />
      <Footer />
      <div className="fixed bottom-5 right-5 z-40 grid gap-3">
        <a
          href="tel:+918072411545"
          className="grid h-14 w-14 place-items-center rounded-full border border-orange/25 bg-panel text-orange shadow-glow transition hover:scale-105 hover:bg-orange hover:text-ink"
          aria-label="Call Sathiya Santhosh Raj"
        >
          <Phone className="h-6 w-6" />
        </a>
        <a
          href="https://wa.me/918072411545"
          className="grid h-14 w-14 place-items-center rounded-full bg-orange text-ink shadow-glow transition hover:scale-105 hover:bg-white"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      </div>
    </main>
  );
}
