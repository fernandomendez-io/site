import HeroBackground from "./components/HeroBackground";

export default function Home() {
  return (
    <div className="relative z-10 min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ─── Navigation ─────────────────────────────────────────────────────────── */

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-emerald-900/30 backdrop-blur-sm bg-black/60">
      <span className="font-mono text-sm text-emerald-400 tracking-widest uppercase">
        FM
      </span>
      <nav className="flex items-center gap-6">
        {[
          ["Stack", "#stack"],
          ["About", "#about"],
          ["Contact", "#contact"],
        ].map(([label, href]) => (
          <a
            key={href}
            href={href}
            className="font-mono text-xs tracking-widest uppercase text-zinc-500 hover:text-emerald-400 transition-colors duration-200"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <HeroBackground />

      {/* HUD corner accent */}
      <div className="absolute top-24 left-6 w-8 h-8 border-t border-l border-emerald-800/60 pointer-events-none z-10" />
      <div className="absolute bottom-16 right-6 w-8 h-8 border-b border-r border-emerald-800/60 pointer-events-none z-10" />

      <div className="relative z-10 px-6 pt-24 pb-16 w-full max-w-5xl mx-auto">
        <div className="space-y-6">
          <p className="section-label">&#47;&#47; INIT</p>

          <h1 className="text-5xl sm:text-7xl font-semibold tracking-tight text-zinc-50 leading-none">
            Fernando
            <br />
            <span className="text-emerald-400">Mendez Lankhaar</span>
          </h1>

          <div className="flex items-center gap-3 font-mono text-sm text-zinc-500">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 glow-accent" />
            <span>Writes Code</span>
            <span className="text-emerald-900">·</span>
            <span>Flies Airplanes</span>
          </div>
          <p className="max-w-xl text-lg text-zinc-400 leading-relaxed">
            I write code and fly planes. <br />
            Captain at a major US airline.
          </p>

          <div className="flex items-center gap-4 pt-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-emerald-700 text-emerald-400 font-mono text-sm hover:bg-emerald-950/40 hover:border-emerald-500 transition-all duration-200"
            >
              Get in touch
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  d="M1 7h12M7 1l6 6-6 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Decorative grid coords */}
        <div className="absolute bottom-0 left-6 font-mono text-xs text-zinc-800 select-none">
          <div>LAT 32.7767° N</div>
          <div>LON 96.7970° W</div>
        </div>
      </div>
    </section>
  );
}

/* ─── Stack ──────────────────────────────────────────────────────────────── */

const stack: Record<string, string[]> = {
  Languages: ["JavaScript", "TypeScript", "PHP", "C / C++"],
  Backend: ["Node.js", "REST APIs", "WebSockets", "Docker"],
  "Reverse Eng.": ["Ghidra", "x64dbg", "Binary Analysis", "IDA Pro"],
  Hardware: ["3D Printing", "Solidworks", "Custom PC Builds"],
};

function Stack() {
  return (
    <section id="stack" className="px-6 py-10 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <p className="section-label">&#47;&#47; STACK</p>
        <div className="flex-1 h-px bg-emerald-900/40" />
      </div>

      <div className="tac-card rounded-lg p-6 font-mono text-sm">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(stack).map(([category, items]) => (
            <div key={category}>
              <p className="text-xs text-emerald-600 tracking-widest uppercase mb-3">
                {category}
              </p>
              <ul className="space-y-1.5">
                {items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-zinc-400"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-700 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── About ──────────────────────────────────────────────────────────────── */

function About() {
  return (
    <section id="about" className="px-6 py-10 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <p className="section-label">&#47;&#47; ABOUT</p>
        <div className="flex-1 h-px bg-emerald-900/40" />
      </div>

      <div className="max-w-2xl space-y-6 text-zinc-400 leading-relaxed">
        <p className="text-zinc-300 text-lg">Hello, I&apos;m Fernando. 👋</p>
        <p>
          I&apos;m a software developer and &ldquo;general tinkerer&rdquo; with
          a passion for deconstructing complex systems to understand how they
          work. <br />
          My journey has taken me from my birthplace in Mexico to growing up in
          Miami, and I now call Dallas home.
        </p>
        <p>
          With a professional background as an Airline Captain, I bring a unique
          perspective on precision and systems safety to my technical work. I
          specialize in backend web development and reverse engineering, fueled
          by a lifelong curiosity for high-performance computing and hardware.
          Whether I&apos;m writing assembly, optimizing backend architecture, or
          fine-tuning a 3D print, I thrive on the challenge of building (and
          occasionally breaking) modern technology.
        </p>

        <div className="pt-2 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: "🖥️",
              title: "Backend Development",
              desc: "Building robust, scalable server-side applications.",
            },
            {
              icon: "🔬",
              title: "Reverse Engineering",
              desc: "Diving deep into binaries and custom architectures.",
            },
            {
              icon: "⚙️",
              title: "Hardware & Automation",
              desc: "High-end PC builds, custom scripting and 3D design.",
            },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="tac-card rounded-lg p-4 space-y-1.5">
              <p className="text-xl">{icon}</p>
              <p className="font-medium text-zinc-300 text-sm">{title}</p>
              <p className="text-xs text-zinc-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ────────────────────────────────────────────────────────────── */

const links = [
  {
    label: "GitHub",
    href: "https://github.com/iflyairplanes",
    mono: "github.com/iflyairplanes",
  },
  {
    label: "Email",
    href: "mailto:hi@fernandomendez.io",
    mono: "hi@fernandomendez.io",
  },
];

function Contact() {
  return (
    <section id="contact" className="px-6 py-10 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-12">
        <p className="section-label">&#47;&#47; CONTACT</p>
        <div className="flex-1 h-px bg-emerald-900/40" />
      </div>

      <div className="tac-card rounded-lg divide-y divide-emerald-900/20">
        {links.map(({ label, href, mono }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex items-center justify-between px-6 py-4 group hover:bg-emerald-950/20 transition-colors duration-200"
          >
            <span className="font-mono text-xs text-zinc-600 w-20">
              {label}
            </span>
            <span className="font-mono text-sm text-zinc-400 group-hover:text-emerald-400 transition-colors duration-200">
              {mono}
            </span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-zinc-700 group-hover:text-emerald-600 transition-colors duration-200"
            >
              <path
                d="M1 13L13 1M13 1H5M13 1v8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-emerald-900/20">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <span className="font-mono text-xs text-zinc-700">
          FERNANDOMENDEZ.IO
        </span>
        <span className="font-mono text-xs text-zinc-700">
          {new Date().getFullYear()}
        </span>
      </div>
    </footer>
  );
}
