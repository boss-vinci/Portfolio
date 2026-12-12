"use client";
import { useEffect, useState, useRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import dynamic from "next/dynamic";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  Menu,
  X,
  CodeXml,
  Smartphone,
  PenTool,
  GraduationCap,
  Mail,
  Globe,
  Pause,
  Play,
} from "lucide-react";
const Art = dynamic(() => import("./FormArt"), { ssr: false });
const mail = "vinciisaboss2008@gmail.com",
  git = "https://github.com/boss-vinci",
  linkedin = "https://www.linkedin.com/in/vincent-michael",
  pdf = "/Vincent-Michael.pdf";
const links = ["Home", "About", "Skills", "Services", "Projects", "Contact"];
const projects = [
  {
    title: "School Management System",
    stack: "Java · Swing · JDBC · H2",
    description:
      "A desktop app for registering students and managing school records.",
    repo: git + "/SchoolManagementSystem",
  },
  {
    title: "Personal Portfolio",
    stack: "Next.js · TypeScript · Three.js",
    description:
      "The site you’re exploring, with a custom 3D sculpture and a private enquiry form.",
    repo:
      process.env.NEXT_PUBLIC_PORTFOLIO_REPO ??
      "https://github.com/boss-vinci/Portfolio",
  },
];
function Demo() {
  const [students, set] = useState(["Ada Cole", "David West"]);
  return (
    <>
      <h3>Student registration</h3>
      <p>
        Browser recreation of the Java workflow. Use fictional names. Records
        clear when you close this demo.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const input = e.currentTarget.student;
          if (input.value.trim()) {
            set([...students, input.value.trim()]);
            input.value = "";
          }
        }}
      >
        <label>
          Student name
          <input name="student" required maxLength={60} />
        </label>
        <button className="primary">Register student</button>
      </form>
      {students.map((s, i) => (
        <div className="row" key={i}>
          {s}
          <button
            aria-label={"Remove " + s}
            onClick={() => set(students.filter((_, k) => k !== i))}
          >
            <X />
          </button>
        </div>
      ))}
    </>
  );
}
function Contact() {
  const [status, set] = useState("");
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const f = e.currentTarget;
        set("Sending…");
        try {
          const r = await fetch("/api/enquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(new FormData(f))),
          });
          if (!r.ok) throw Error();
          f.reset();
          set("Thank you. Your enquiry has been received.");
        } catch {
          set("Couldn’t save your enquiry. Please email me directly.");
        }
      }}
    >
      <label>
        Your name
        <input required name="name" autoComplete="name" maxLength={150} />
      </label>
      <label>
        Email address
        <input
          type="email"
          required
          name="email"
          autoComplete="email"
          maxLength={150}
        />
      </label>
      <input hidden name="website" tabIndex={-1} autoComplete="off" />
      <label>
        Tell me about your project
        <textarea required name="message" maxLength={3000} rows={4} />
      </label>
      <button className="primary" disabled={status === "Sending…"}>
        Send enquiry <ArrowUpRight />
      </button>
      <p role="status">{status}</p>
    </form>
  );
}
export default function Page() {
  const [open, toggle] = useState(false),
    [active, mark] = useState("Home"),
    [paused, pause] = useState(false),
    [demo, show] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    function scroll() {
      const current = links
        .filter(
          (l) =>
            document.getElementById(l.toLowerCase())!.getBoundingClientRect()
              .top <
            innerHeight * 0.4,
        )
        .pop();
      mark(current || "Home");
      if (scrollY < innerHeight * 1.4)
        root.style.setProperty("--offset", scrollY * 0.09 + "px");
    }
    function move(e: PointerEvent) {
      if (reduce.matches || e.pointerType !== "mouse") return;
      root.style.setProperty("--x", e.clientX + "px");
      root.style.setProperty("--y", e.clientY + "px");
      root.style.setProperty(
        "--turn",
        8 * (e.clientX / innerWidth - 0.5) + "deg",
      );
      const a = (e.target as HTMLElement).closest<HTMLElement>(".primary");
      if (a) {
        const b = a.getBoundingClientRect();
        a.style.translate =
          (e.clientX - b.left - b.width / 2) * 0.06 +
          "px " +
          (e.clientY - b.top - b.height / 2) * 0.12 +
          "px";
        a.onpointerleave = () => (a.style.translate = "");
      }
    }
    scroll();
    addEventListener("scroll", scroll);
    addEventListener("pointermove", move);
    return () => {
      removeEventListener("scroll", scroll);
      removeEventListener("pointermove", move);
    };
  }, []);
  const nav = links.map((l) => (
    <a
      key={l}
      className={active === l ? "active" : ""}
      onClick={() => toggle(false)}
      href={"#" + l.toLowerCase()}
    >
      {l}
    </a>
  ));
  const logo = (
    <a aria-label="Vincent Michael home" href="#home" className="logo">
      <img width="50" height="34" src="/icon.svg" alt="" />
    </a>
  );
  return (
    <MotionConfig reducedMotion="user">
      <div className="intro" aria-hidden>
        VM<span>.</span>
      </div>
      <div className="cursor" />
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <div className="wrap flex items-center justify-between">
          {logo}
          <nav className={open ? "open" : ""}>{nav}</nav>
          <a
            href="#contact"
            className="outlineBtn"
            onClick={() => toggle(false)}
          >
            Let’s talk <ArrowUpRight />
          </a>
          <button
            aria-label="Navigation"
            aria-expanded={open}
            onClick={() => toggle(!open)}
            className="menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main className="wrap">
        <section id="home" className={paused ? "paused" : ""}>
          <div className="copy">
            <div className="badge">
              <i />
              Available for projects
            </div>
            <p className="hello">
              Hi, I’m <strong>Vincent Michael.</strong>
            </p>
            <h1>
              Building digital
              <br />
              experiences that
              <br />
              make an <em>impact.</em>
            </h1>
            <p className="desc">
              Web and app developer focused on creating modern, functional and
              visually engaging digital experiences through technology,
              creativity and innovative design.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                Explore My Work <ArrowUpRight />
              </a>
              <a className="outlineBtn" href="#contact">
                Get in Touch <Mail />
              </a>
              <a className="download" href={pdf} download>
                <Download />
                Download Resume
              </a>
            </div>
          </div>
          <div className="art">
            <div className="orb">
              <Art />
            </div>
            <button
              aria-label={paused ? "Play animation" : "Pause animation"}
              onClick={() => pause(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          </div>
          <div className="base">
            <a href="#about">
              <ArrowDown /> Scroll to explore
            </a>
            <div>
              <Globe /> Port Harcourt, Nigeria
            </div>
          </div>
        </section>
        {[
          "About",
          "Skills",
          "Services",
          "Projects",
          "Process",
          "Resume",
          "Contact",
        ].map((s, i) => (
          <motion.section
            id={s.toLowerCase()}
            key={s}
            initial={{ y: 15 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            className="blockSection"
          >
            <div className="eyebrow">
              0{i + 1} / {s}
            </div>
            {i === 0 && (
              <>
                <h2>About me</h2>
                <h3>Web & App Developer | Digital Experience Creator</h3>
                <p>
                  I’m Vincent, a software engineering student at NIIT in Port
                  Harcourt. Building a school management system taught me how a
                  simple registration form connects to a database. Now I’m
                  exploring how motion, typography and responsive layouts can
                  make everyday tasks feel intuitive.
                </p>
                <p>
                  I’m working towards building full-stack products for
                  businesses and brands, from the first sketch to the final
                  release.
                </p>
              </>
            )}
            {i === 1 && (
              <>
                <h2>My toolkit</h2>
                {[
                  [
                    "Languages",
                    "HTML5, CSS, JavaScript, TypeScript, Java, Python",
                  ],
                  [
                    "Web & mobile",
                    "React, Next.js, Tailwind CSS, Node.js, React Native, Expo",
                  ],
                  [
                    "Design & motion",
                    "Figma, Photoshop, Framer Motion, Three.js",
                  ],
                  [
                    "Development",
                    "Git, GitHub, VS Code, Vercel, Maven, JDBC, H2",
                  ],
                ].map(([t, d]) => (
                  <div className="row" key={t}>
                    <strong>{t}</strong>
                    <span>{d}</span>
                  </div>
                ))}
              </>
            )}
            {i === 2 && (
              <>
                <h2>What I build</h2>
                <div className="cards">
                  {[CodeXml, Smartphone, PenTool].map((Icon, j) => (
                    <article key={j}>
                      <Icon />
                      <h3>
                        {
                          [
                            "Web development",
                            "App development",
                            "Digital design",
                          ][j]
                        }
                      </h3>
                      <p>
                        {
                          [
                            "Responsive business sites, online stores and portfolios that load quickly.",
                            "Mobile and desktop tools for tasks like registration, bookings and record keeping.",
                            "Wireframes, interactive prototypes and visual identities that carry across screens.",
                          ][j]
                        }
                      </p>
                    </article>
                  ))}
                </div>
              </>
            )}
            {i === 3 && (
              <>
                <h2>Selected work</h2>
                <div className="cards">
                  {projects.map((p, j) => (
                    <article className="project" key={p.title}>
                      <div className="visual">
                        {j ? <img src="/icon.svg" alt="" /> : <GraduationCap />}
                      </div>
                      <small>{p.stack}</small>
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                      <div className="flex gap-6">
                        {j ? (
                          <a href="#home">
                            View live <ArrowUp />
                          </a>
                        ) : (
                          <button
                            onClick={() => {
                              show(true);
                              modal.current?.showModal();
                            }}
                          >
                            Try demo <ArrowUpRight />
                          </button>
                        )}
                        {p.repo && (
                          <a href={p.repo}>
                            GitHub <ArrowUpRight />
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </>
            )}
            {i === 4 && (
              <>
                <h2>Development process</h2>
                {[
                  "Discover|We define who the product serves, the core task and what success looks like.",
                  "Design|I map the user journey and prototype key screens for feedback.",
                  "Develop|I build reusable components and connect them to the data they need.",
                  "Test & launch|I check accessibility, performance and device layouts before deployment and handover.",
                ].map((v) => (
                  <div className="row" key={v}>
                    <strong>{v.split("|")[0]}</strong>
                    <span>{v.split("|")[1]}</span>
                  </div>
                ))}
              </>
            )}
            {i === 5 && (
              <>
                <h2>My résumé</h2>
                <div className="actions">
                  <a
                    className="primary"
                    href={pdf}
                    target="_blank"
                    rel="noopener"
                  >
                    View Resume <ArrowUpRight />
                  </a>
                  <a className="download" download href={pdf}>
                    <Download />
                    Download Resume
                  </a>
                </div>
              </>
            )}
            {i === 6 && (
              <div className="cards">
                <div>
                  <h2>Get in touch</h2>
                  <p>
                    Have a project in mind? Tell me what you’d like to build.
                  </p>
                  <a href={"mailto:" + mail}>{mail}</a>
                  <br />
                  <a href="tel:+2347075696631">+234 707 569 6631</a>
                </div>
                <Contact />
              </div>
            )}
          </motion.section>
        ))}
        <dialog ref={modal} onClose={() => show(false)}>
          <button
            className="float-right"
            aria-label="Close"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
          {demo && <Demo />}
        </dialog>
      </main>
      <footer className="wrap">
        <div className="flex flex-wrap gap-6">
          {nav}
          <a href="#process">Process</a>
          <a href="#resume">Resume</a>
        </div>
        <div className="row">
          <span>© {new Date().getFullYear()} Vincent Michael</span>
          <div className="flex gap-5">
            <a href={git}>
              GitHub <ArrowUpRight />
            </a>
            <a href={linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
