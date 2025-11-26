
import React, { useEffect, useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';
import PnCPage from './PNCPage';

// Simple icon components to avoid extra icon libs
const MenuIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CloseIcon = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Projects list pulled from your original HTML (keeps your links)
const PROJECTS = [
  { title: 'C# Technical Documentation', img: '/assets/projects/csharp-documentation.png', live: 'https://csharp-brief-documentation-dev.netlify.app/', code: 'https://github.com/Valloiced/technical-documentation-c-sharp' },
  { title: 'Game of Life', img: '/assets/projects/game-of-life.png', live: 'https://gameoflife-al.netlify.app/', code: 'https://github.com/Valloiced/game-of-life' },
  { title: 'Pinnacle Dark Mode Extension', img: '/assets/projects/pinnacle-dark-mode.png', live: 'https://drive.google.com/uc?export=download&id=1_3F2-3RM1zhzZvWM36GXtvHd-E1wbRfU', code: 'https://github.com/Valloiced/pinnacle-dark-mode' },
  { title: 'Random Quote Generator', img: '/assets/projects/quote-generator.png', live: 'https://quote-generator-al.netlify.app/', code: 'https://github.com/Valloiced/random-quote-generator' },
  { title: 'Simple Pong', img: '/assets/projects/simple-pong.png', live: 'https://not-so-impressive-pong.netlify.app/', code: 'https://github.com/Valloiced/pong' },
  { title: 'Simple Snake Game', img: '/assets/projects/snake-game.png', live: 'https://snake-game-by-vince.netlify.app/', code: 'https://github.com/Valloiced/Snake-game-canvas' },
  { title: 'TravelTrove', img: '/assets/projects/traveltrove.png', live: 'https://traveltrove-al.netlify.app', code: 'https://github.com/Valloiced/travel-trove' },
  { title: 'ECHO', img: '/assets/projects/echo.png', live: 'https://echo-game.netlify.app/', code: 'https://github.com/Valloiced/echo-game' },
];

const SKILLS = {
  web: [
    '/assets/brands/html.png',
    '/assets/brands/css.png',
    '/assets/brands/javascript.png',
    '/assets/brands/typescript.png',
    '/assets/brands/npm.png',
    '/assets/brands/nodejs.png',
    '/assets/brands/mongodb.png',
    '/assets/brands/react 2.png',
    '/assets/brands/nextjs.png',
    '/assets/brands/tailwind.png',
  ],
  tools: ['/assets/brands/git.png', '/assets/brands/firebase.png', '/assets/brands/figma.png']
};

function usePathRoute() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const push = (to) => {
    window.history.pushState({}, '', to);
    setPath(to);
  };
  return { path, push };
}

function Header({ onOpenMobile, onNavigate }) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/60 dark:bg-slate-900/60 border-b border-slate-200/50 dark:border-slate-700">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="flex items-center gap-2">
            <img src="/assets/portfolio-logo.png" alt="logo" className="w-10 h-10 object-contain rounded" />
            <div className="hidden sm:block">
              <div className="font-semibold">Vince Sualog</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">Full-Stack Web Developer</div>
            </div>
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-slate-700 dark:text-slate-200">
          <button className="hover:underline" onClick={() => onNavigate('#about')}>About</button>
          <button className="hover:underline" onClick={() => onNavigate('#skills')}>Skills</button>
          <button className="hover:underline" onClick={() => onNavigate('#projects')}>Projects</button>
          <button className="hover:underline" onClick={() => onNavigate('/school')}>PnC</button>
        </nav>

        <div className="flex items-center gap-3">
          <button onClick={onOpenMobile} className="md:hidden p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700">
            <MenuIcon />
          </button>
          <a href="mailto:vinhs1605@gmail.com" className="hidden sm:inline-block px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-sm">Contact</a>
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ open, onClose, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed inset-0 z-50 flex justify-end"
        >
          <div className="w-80 max-w-full bg-white dark:bg-slate-900 shadow-xl h-full p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="font-semibold">Menu</div>
              <button onClick={onClose} className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700"><CloseIcon /></button>
            </div>
            <nav className="flex flex-col gap-4 text-lg">
              <button onClick={() => { onNavigate('#about'); onClose(); }} className="text-left">About</button>
              <button onClick={() => { onNavigate('#skills'); onClose(); }} className="text-left">Skills</button>
              <button onClick={() => { onNavigate('#projects'); onClose(); }} className="text-left">Projects</button>
              <button onClick={() => { onNavigate('/school'); onClose(); }} className="text-left">PnC</button>
              <a href="mailto:vinhs1605@gmail.com" className="mt-6 px-3 py-2 rounded bg-slate-100 dark:bg-slate-800 text-center">Contact</a>
            </nav>
          </div>
          <div onClick={onClose} className="flex-1 bg-black/30" />
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function Hero() {
  return (
    <section className="pt-12 pb-10 bg-[#030b1c] text-white">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 }} className="text-4xl sm:text-5xl font-extrabold leading-tight">Hi, I'm <span className="text-indigo-600">Vince</span></motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 text-slate-700 dark:text-slate-300 max-w-xl">A first-year college student passionate about building clean, accessible web applications. I focus on maintainable code, helpful UI, and learning by doing.</motion.p>

          <div className="mt-6 flex gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-indigo-600 text-white">See Projects</a>
            <a href="mailto:vinhs1605@gmail.com" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border">Contact</a>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-slate-600">
            <li>Full-Stack Web Developer</li>
            <li>React • Node • MongoDB</li>
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          className="relative flex justify-center"
        >
          <div className="w-full max-w-sm aspect-square rounded-3xl overflow-hidden shadow-lg">
            <img
              src="/assets/profile-img-r.png"
              alt="profile"
              className="w-full h-full object-cover rounded-[35%]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-12 bg-slate-50 dark:bg-slate-900/40">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-1 flex justify-center md:justify-start">
          <div className="w-80 h-80 rounded-2xl shadow p-3">
            <img src="/assets/profile-img-v.png" className="w-full h-full object-cover object-top rounded-xl" />
          </div>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold">About Me</h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300">A first-year college student aspiring to excel as a Full-stack Developer. Proficient in multiple languages and frameworks, I am dedicated to expanding my skills, seeking innovative projects, and collaborating in tech. My approach prioritizes clarity, accessibility, and learning through building.</p>
          <div className="mt-4">
            <a href="#projects" className="inline-block px-4 py-2 rounded-md bg-indigo-600 text-white">My Projects</a>
          </div>

          {/* Add placeholder contact information */}
          <div className="mt-6 text-sm text-slate-500 dark:text-slate-400">
            <p>Email: <span className="text-white">vinhs1605@gmail.com</span></p>
            <p>Phone: <span className="text-white">+63 951 644 4109</span></p>
            <p>Location: <span className="text-white">Philippines</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}


function Skills() {
  const renderBrand = (src, i) => (
    <div key={i} className="w-25 h-25 rounded-lg bg-white dark:bg-slate-500 shadow flex items-center justify-center p-3">
      <img src={src} alt="brand" className="max-h-10 object-contain" />
    </div>
  );

  return (
    <section id="skills" className="py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-semibold">Skills</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium">Web Development</h3>
            <div className="mt-4 grid grid-cols-5 gap-3">
              {SKILLS.web.map((s, i) => renderBrand(s, i))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium">Tools & Technologies</h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {SKILLS.tools.map((s, i) => renderBrand(s, i))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <motion.article whileHover={{ y: -6 }} className="bg-white dark:bg-slate-800 rounded-xl shadow overflow-hidden">
      <div className="h-44 md:h-52 w-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
        <img src={project.img} alt={project.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{project.title}</h3>
          <div className="flex gap-3">
            <a href={project.live} target="_blank" rel="noreferrer" className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700">Live</a>
            <a href={project.code} target="_blank" rel="noreferrer" className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700">Code</a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-12 bg-slate-50 dark:bg-transparent">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-12 py-8 text-sm text-slate-500">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p>© {new Date().getFullYear()} Vince Sualog — Built with React</p>

        {/* Add placeholder contact information in footer */}
        <div className="mt-4 text-sm">
          <p>Email: <span className="text-white">vinhs1605@gmail.com</span></p>
          <p>Phone: <span className="text-white">+63 951 644 4109</span></p>
          <p>Location: <span className="text-white">Philippines</span></p>
        </div>
      </div>
    </footer>
  );
}

// function PnCPage() {
//   // A minimal, clean page where you can paste your school portfolio content later
//   return (
//     <div className="min-h-screen flex flex-col">
//       <div className="max-w-4xl mx-auto px-4 py-12">
//         <h1 className="text-3xl font-bold">PnC — School Portfolio</h1>
//         <p className="mt-4 text-slate-700 dark:text-slate-300">This page is reserved for your class portfolio. Replace the content below with your school materials (reports, links, screenshots). The layout is intentionally simple and printer-friendly.</p>

//         <div className="mt-8 space-y-6">
//           <div className="p-4 border rounded-lg bg-white dark:bg-slate-800 shadow">
//             <h3 className="font-semibold">Project / Assignment Title</h3>
//             <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Short description of the project. Add links to GitHub or hosted demos using the buttons on the right.</p>
//             <div className="mt-3 flex gap-3">
//               <a className="px-3 py-1 rounded border" href="#">Demo</a>
//               <a className="px-3 py-1 rounded border" href="#">Repo</a>
//             </div>
//           </div>

//           <div className="p-4 border rounded-lg bg-white dark:bg-slate-800 shadow">
//             <h3 className="font-semibold">Another Project</h3>
//             <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Add more details here for your professor.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

export default function App() {
  const { path, push } = usePathRoute();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // Scroll to anchors when path is a hash
    if (path.startsWith('#')) {
      const id = path.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // close mobile menu on route change
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
  }, [path]);

  const navigate = (to) => {
    // support both hash anchors and /school
    if (to.startsWith('#')) {
      push(to);
      const id = to.replace('#', '');
      const el = document.getElementById(id);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
    } else {
      push(to);
    }
  };

  // simple client-side router
  const isSchool = path === '/school';

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 antialiased w-full">
      <a className="sr-only focus:not-sr-only" href="#main">Skip to content</a>

      <Header onOpenMobile={() => setMobileOpen(true)} onNavigate={navigate} />
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} onNavigate={navigate} />

      <main id="main" className="pt-6">
        <AnimatePresence mode="wait" initial={false}>
          {isSchool ? (
            <motion.div key="school" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <PnCPage />
            </motion.div>
          ) : (
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Footer />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
