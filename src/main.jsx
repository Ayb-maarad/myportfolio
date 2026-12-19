import CursorHalo from "./CursorHalo";
import Fireflies from "./Fireflies";
import { reveal } from "./reveal";
import Expertise from "./Expertise";
import ScrollBackground from "./ScrollBackground";
import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  MapPin,
  Mail,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./style.css";
import { jobs, education, projects, email, github } from "./content";

import githubLogo from "simple-icons/icons/github.svg";
const links = {
  profil: "À propos",
  expertise: "Expertise",
  projets: "Projets",
  parcours: "Parcours",
  contact: "Contact",
};
function Header() {
  const [open, toggle] = useState(false),
    [active, set] = useState("");
  useEffect(() => {
    function update() {
      set(
        Object.keys(links)
          .reverse()
          .find(
            (id) =>
              document.getElementById(id).getBoundingClientRect().top <
              innerHeight * 0.45,
          ) || "",
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={open || active ? "solid" : ""}
      onKeyDown={(e) => e.key === "Escape" && toggle(false)}
    >
      <a className="brand" href="#accueil" onClick={() => toggle(false)}>
        Ayoub <span>Maarad</span>
      </a>
      <nav className={open ? "open" : ""}>
        {Object.entries(links).map(([id, title]) => (
          <a
            key={id}
            href={"#" + id}
            className={id}
            aria-current={active === id ? "location" : undefined}
            onClick={() => toggle(false)}
          >
            {title}
          </a>
        ))}
      </nav>
      <button
        className="menu"
        aria-label="Menu"
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Waves() {
  const canvas = useRef();
  const [ready, set] = useState(false);
  useEffect(() => {
    let dispose,
      alive = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("./scene")
          .then(({ mount }) => {
            if (alive) {
              dispose = mount(canvas.current);
              set(true);
            }
          })
          .catch(() => set(false));
      },
      { rootMargin: "300px" },
    );
    observer.observe(canvas.current);
    return () => {
      observer.disconnect();
      alive = false;
      dispose?.();
    };
  }, []);
  return (
    <div className="art">
      <canvas
        ref={canvas}
        aria-hidden="true"
        style={{ opacity: ready ? 1 : 0 }}
      />
    </div>
  );
}
function GithubIcon() {
  return (
    <i
      className="logo"
      aria-hidden="true"
      style={{
        maskImage: 'url("' + githubLogo + '")',
        background: "currentColor",
      }}
    />
  );
}
function Welcome() {
  return (
    <section id="accueil">
      <Waves />
      <div className="wrap hero">
        <div className="intro">
          <div ref={reveal} className="prompt">
            $ ./bienvenue
            <span />
          </div>
          <h1 ref={reveal}>
            Salut, moi c’est <em>Ayoub</em>.
            <span className="hero-role">
              Ingénieur <span aria-hidden="true">|</span> Développeur Full Stack
            </span>
          </h1>
          <div className="social" ref={reveal}>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon />
            </a>
          </div>
        </div>
      </div>
      <a className="scroll" href="#profil" aria-label="Découvrir mon profil">
        <ArrowDown />
      </a>
    </section>
  );
}
function Profile() {
  return (
    <section id="profil" aria-label="Profil">
      <div className="wrap profile">
        <p ref={reveal}>
          Étudiant en MSc2 Architecture des systèmes d’information à Epitech
          Lille. Je recherche une alternance ou un stage de 6 mois.
        </p>
        <p ref={reveal}>Disponible immédiatement.</p>
        <span ref={reveal} className="location">
          <MapPin aria-hidden="true" /> Roubaix, France
        </span>
      </div>
    </section>
  );
}
function SafeRouteMap() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g opacity=".23" strokeWidth="2">
        <path d="M5 42 100 8l93 50 77-41 85 17M6 80l84-30 70 41 113-49 81 30M5 116l90-30 80 46 145-65 35 15" />
        <path d="M35 10 69 143M109 5 88 144M157 8l-33 134M202 5l44 137M253 6l50 137M340 0l-30 142" />
      </g>
      <path
        d="M16 141Q100 116 171 122T342 5"
        stroke="#7193ff"
        strokeWidth="12"
        opacity=".42"
      />
      <path
        className="map-route"
        pathLength="1"
        d="M50 99 92 84 139 110 166 75 225 48 265 67 306 49"
      />
      <circle cx="50" cy="99" r="6" fill="#102741" />
      <g transform="translate(306 49)">
        <path
          fill="#123653"
          d="M0 0Q-16-16-16-26a16 16 0 1 1 32 0Q16-16 0 0Z"
        />
        <path d="M-6-26H6M0-32v12" />
      </g>
      <g stroke="#ffbb82" transform="translate(149 25)">
        <path d="M0-16 18 15H-18Z" fill="#223251" />
        <path d="M0-5v7M0 8v.5" />
      </g>
    </g>
  );
}
function ForecastChart() {
  return (
    <g>
      <path
        d="M8 28H352M8 62H352M8 96H352M8 130H352"
        opacity=".18"
        strokeWidth="1"
      />
      <path
        d="M203 10V130"
        strokeDasharray="3 5"
        opacity=".5"
        strokeWidth="1.5"
      />
      <path
        d="M203 65Q244 23 273 15T352 34V104Q301 52 274 59T203 65Z"
        stroke="none"
        fill="currentColor"
        opacity=".13"
      />
      <g className="forecast-lines" strokeLinecap="round">
        <path
          stroke="#78daff"
          d="M8 118C40 117 45 82 66 92S95 119 118 82 150 40 170 63Q183 79 203 65"
        />
        <path strokeDasharray="6 7" d="M203 65C243 50 269 4 316 44L352 69" />
        <circle cx="203" cy="65" r="5" fill="#192045" />
      </g>
      <g stroke="none" fill="currentColor" fontSize="12">
        <text x="8" y="146" fill="#78daff">
          Historique
        </text>
        <text x="352" y="146" textAnchor="end">
          Prévision
        </text>
      </g>
    </g>
  );
}
function ProjectDetails({ project, active }) {
  const { title, desc, badge, techniques, tech } = project;
  const animate = active ? reveal : null;
  return (
    <div className="project-details" aria-hidden={!active} inert={!active}>
      <div className="project-heading" ref={animate}>
        <h3>{title}</h3>
        {badge && <small className="project-badge">{badge}</small>}
      </div>
      <p ref={animate}>{desc}</p>
      <dl ref={animate} className="project-skills">
        <dt>Techniques étudiées</dt>
        <dd>{techniques}</dd>
      </dl>
      <div className="tags">
        {tech.split(" · ").map((t, i) => (
          <span ref={animate} style={{ "--order": i }} key={t}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
function Projects() {
  const [index, set] = useState(0);
  const { theme } = projects[index];
  return (
    <section id="projets" className={"project " + theme}>
      <div className="wrap">
        <h2 ref={reveal}>Projets</h2>
        <div className="split">
          <div key={theme} ref={reveal} className="mock" aria-hidden="true">
            <div className="screen">
              <div className="bar">● ● ●</div>
              <small className="project-stack">
                {projects.map(({ title }, i) => (
                  <span key={title} aria-hidden={i !== index}>
                    {title}
                  </span>
                ))}
              </small>
              <svg
                viewBox="0 0 360 150"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
              >
                {theme === "map" ? (
                  <SafeRouteMap />
                ) : theme === "forecast" ? (
                  <ForecastChart />
                ) : theme === "clock" ? (
                  <>
                    {[56, 87, 46, 99, 75, 30, 40].map((h, i) => (
                      <rect
                        key={i}
                        style={{ "--order": i }}
                        x={i * 27 + 16}
                        y={128 - h}
                        width="16"
                        height={h}
                        rx="6"
                        fill="currentColor"
                      />
                    ))}
                    <circle cx="270" cy="79" r="52" />
                    <path d="M270 44v35l26 14" />
                  </>
                ) : theme === "budget" ? (
                  <>
                    <circle
                      cx="80"
                      cy="75"
                      r="50"
                      strokeWidth="22"
                      opacity=".3"
                    />
                    <circle
                      cx="80"
                      cy="75"
                      r="50"
                      strokeWidth="22"
                      strokeDasharray="170 180"
                    />
                    <path d="M155 120L181 75L222 95L264 45L290 64L338 22" />
                  </>
                ) : theme === "network" ? (
                  <>
                    {[60, 180, 300].map((x) => (
                      <g key={x}>
                        <path d={"M180 44V70H" + x + "V95"} />
                        <rect x={x - 35} y={95} width="70" height="39" rx="8" />
                      </g>
                    ))}
                    <rect x="144" y="6" width="72" height="38" rx="8" />
                  </>
                ) : (
                  <>
                    {Array.from({ length: 9 }, (_, i) => (
                      <path
                        key={i}
                        opacity={0.4 + (i % 3) * 0.25}
                        strokeWidth="6"
                        d={
                          "M" +
                          (15 + (i % 3) * 24) +
                          " " +
                          (10 + i * 16) +
                          "h" +
                          (40 + ((i * 71) % 200))
                        }
                      />
                    ))}
                  </>
                )}
              </svg>
            </div>
          </div>
          <div className="project-stack" aria-live="polite" aria-atomic="true">
            {projects.map((project, i) => (
              <ProjectDetails
                key={project.title}
                project={project}
                active={i === index}
              />
            ))}
          </div>
        </div>
        <div ref={reveal} className="controls">
          <button
            aria-label="Projet précédent"
            onClick={() => set((index + projects.length - 1) % projects.length)}
          >
            <ArrowLeft />
          </button>
          0{index + 1} / 0{projects.length}
          <button
            aria-label="Projet suivant"
            onClick={() => set((index + 1) % projects.length)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
function Path() {
  const [study, set] = useState(false);
  return (
    <section id="parcours">
      <div className="wrap">
        <h2 ref={reveal}>Parcours</h2>
        <div ref={reveal} className="tabs">
          {["Expériences", "Formation"].map((s, i) => (
            <button
              key={s}
              onClick={() => set(!!i)}
              aria-pressed={study === !!i}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="timeline">
          {(study ? education : jobs).map(
            ([time, org, place, title, desc, details], i) => (
              <article ref={reveal} style={{ "--order": i }} key={time}>
                <time>{time}</time>
                <h3>
                  {org} · {place}
                </h3>
                <b>{title}</b>
                {desc && <p>{desc}</p>}
                {details && (
                  <>
                    <ul className="missions">
                      {details.missions.map((mission) => (
                        <li key={mission}>{mission}</li>
                      ))}
                    </ul>
                    <div className="tags">
                      {details.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </>
                )}
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
function Contact() {
  return (
    <footer id="contact" aria-label="Contact">
      <Waves />
      <div className="wrap">
        <div className="prompt" ref={reveal} aria-hidden="true">
          $ ./contact
          <span />
        </div>
        <div className="contact-details contact-links" ref={reveal}>
          <a href={"mailto:" + email}>
            <Mail aria-hidden="true" />
            {email}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <a href={github} target="_blank" rel="noreferrer">
            <GithubIcon />
            GitHub
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
      <a href="#accueil" className="scroll" aria-label="Retour en haut">
        <ArrowUp aria-hidden="true" />
      </a>
    </footer>
  );
}
createRoot(document.getElementById("root")).render(
  <>
    <ScrollBackground />
    <Header />
    <main>
      <Welcome />
      <Profile />
      <Expertise />
      <Projects />
      <Path />
    </main>
    <Contact />
    <Fireflies />
    <CursorHalo />
  </>,
);
