import { reveal } from "./reveal";
import React, { useEffect, useRef, useState } from "react";
import {
  CodeXml,
  Server,
  Database,
  Boxes,
  ShieldCheck,
  Workflow,
  ArrowRight,
  ArrowLeft,
  ScanSearch,
  Network,
  KeyRound,
  Container,
  ChartNoAxesCombined,
  Spline,
  Repeat2,
  Braces,
  Smartphone,
} from "lucide-react";
import "./expertise.css";

const logos = import.meta.glob(
  "../node_modules/simple-icons/icons/{react,redux,javascript,typescript,html5,css,tailwindcss,nodedotjs,nestjs,express,python,springboot,postgresql,mongodb,docker,linux,kubernetes,helm,git,owasp,jsonwebtokens,uml}.svg",
  { query: "?url", import: "default", eager: true },
);

const groups = [
  {
    label: "Frontend",
    icon: CodeXml,
    items: [
      ["HTML", "html5", "#e34f26"],
      ["CSS", "css", "#663399"],
      ["Tailwind CSS", "tailwindcss", "#049dbb"],
      ["JavaScript", "javascript", "#e7b600"],
      ["React.js", "react", "#18acda"],
      ["React Native", Smartphone, "#168eae"],
      ["Redux", "redux", "#764abc"],
      ["TypeScript", "typescript", "#3178c6"],
    ],
  },
  {
    label: "Backend",
    icon: Server,
    items: [
      ["Node.js", "nodedotjs", "#559e45"],
      ["Express.js", "express", "#252735"],
      ["NestJS", "nestjs", "#e0234e"],
      ["Java Spring Boot", "springboot", "#62a52b"],
      ["Python", "python", "#3776ab"],
      ["API REST", Braces, "#7053ba"],
    ],
  },
  {
    label: "Base de données",
    icon: Database,
    items: [
      ["SQL", Database, "#5268b6"],
      ["PostgreSQL", "postgresql", "#4169a1"],
      ["MongoDB", "mongodb", "#47a248"],
    ],
  },
  {
    label: "DevOps",
    icon: Boxes,
    items: [
      ["Docker", "docker", "#2496ed"],
      ["Docker Compose", Container, "#2266ca"],
      ["Linux", "linux", "#151527"],
      ["Kubernetes", "kubernetes", "#326ce5"],
      ["Helm", "helm", "#0f1689"],
    ],
    note: "Notions de Kubernetes et de Helm.",
  },
  {
    label: "Cybersécurité & Réseaux",
    icon: ShieldCheck,
    items: [
      ["Sécurité applicative (OWASP)", "owasp", "#2f4666"],
      ["Pentesting", ScanSearch, "#19795a"],
      ["Protocoles réseau", Network, "#4c75bf"],
      ["Authentification JWT", "jsonwebtokens", "#704bb1"],
      ["Cryptographie", KeyRound, "#c15839"],
    ],
    note: "Notions de sécurité applicative (OWASP), de pentesting et de cryptographie.",
  },
  {
    label: "Génie logiciel & Méthodologies",
    icon: Workflow,
    items: [
      ["Git", "git", "#f05032"],
      ["Agile", Repeat2, "#2851af"],
      ["Cycle en V", Spline, "#7150c5"],
      ["UML / SysML", "uml", "#52437d"],
      ["Statistiques et analyse de données", ChartNoAxesCombined, "#13796c"],
    ],
    note: "Certification IBM · DevOps and Software Engineering (Coursera)",
  },
];

function Skill({ order, item: [name, Icon, color] }) {
  const url =
    typeof Icon === "string" &&
    logos["../node_modules/simple-icons/icons/" + Icon + ".svg"];
  return (
    <li ref={reveal} style={{ "--order": order }}>
      {url ? (
        <i
          className="logo"
          style={{ background: color, maskImage: 'url("' + url + '")' }}
        />
      ) : (
        <Icon aria-hidden="true" color={color} strokeWidth={1.6} />
      )}
      {name}
    </li>
  );
}

export default function Expertise() {
  const [index, setIndex] = useState(0);
  const filters = useRef(null);
  const group = groups[index];
  useEffect(() => {
    const row = filters.current;
    const observer = new ResizeObserver(() => {
      if (row.scrollWidth > row.clientWidth) {
        const button = row.querySelector('[aria-pressed="true"]');
        center(row, button);
      }
    });
    observer.observe(row);
    return () => observer.disconnect();
  }, []);
  function center(row, button) {
    row.scrollTo({
      left: button.offsetLeft + (button.offsetWidth - row.clientWidth) / 2,
    });
  }
  function select(next, focus = false) {
    const target = (next + groups.length) % groups.length;
    setIndex(target);
    const row = filters.current;
    const button = row.children[target];
    if (focus) button.focus({ preventScroll: true });
    if (row.scrollWidth > row.clientWidth) {
      center(row, button);
    }
  }
  function navigate(e) {
    const keys = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: groups.length - 1,
    };
    if (Object.hasOwn(keys, e.key)) {
      e.preventDefault();
      select(keys[e.key], true);
    }
  }
  return (
    <section id="expertise">
      <div className="wrap">
        <div ref={reveal} className="expertise-title">
          <h2>Expertise</h2>
          <div className="skill-arrows">
            <button
              aria-label="Catégorie précédente"
              onClick={() => select(index - 1)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Catégorie suivante"
              onClick={() => select(index + 1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="skills">
          <div
            ref={filters}
            className="filters"
            role="group"
            aria-label="Domaines de compétences"
            onKeyDown={navigate}
          >
            {groups.map(({ label, icon: Icon }, i) => (
              <button
                ref={reveal}
                style={{ "--order": i }}
                key={label}
                aria-controls="skills-panel"
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                <Icon aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <div id="skills-panel" aria-live="polite" aria-atomic="true">
            <div className="skillview" key={group.label}>
              <h3 ref={reveal}>{group.label}</h3>
              <ul className="logos">
                {group.items.map((item, i) => (
                  <Skill order={i} key={item[0]} item={item} />
                ))}
              </ul>
              {group.note && <p ref={reveal}>{group.note}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
