import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import {
  email,
  github,
  skills,
  education,
  cvProjects,
  jobs,
} from "../src/content.js";

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
const entries = (items) =>
  items
    .map(
      ([date, org, place, title, desc]) =>
        "<section><time>" +
        date +
        "</time><b>" +
        title +
        "</b> · " +
        org +
        ", " +
        place +
        (desc ? "<div>" + desc + "</div>" : "") +
        "</section>",
    )
    .join("");
await page.setContent(`<!doctype html><html lang="fr"><meta charset="utf-8"><title>Ayoub Maarad | Développeur Full Stack</title>
<style>
@page{size:A4;margin:13mm 15mm}
body{margin:0;color:#243148;font:10pt/1.35 Arial,sans-serif}
h1{font-size:26pt;letter-spacing:-1px;margin:0;color:#101729}
h1 span{font-size:15pt;margin-left:12px;letter-spacing:-.3px}
h1 span,h2,a{color:#144ed4}
h2{text-transform:uppercase;letter-spacing:1px;font-size:10pt;border-bottom:1px solid #ccd7e8;margin:14px 0 6px;padding-bottom:3px}
time{float:right;color:#435576;font-size:9pt}
section{margin-bottom:6px}
b{color:#101729}p{margin:8px 0}
</style>
<h1>Ayoub Maarad <span>Développeur Full Stack</span></h1>
Roubaix, France · <a href="mailto:${email}">${email}</a> · <a href="${github}">github.com/Ayb-maarad</a> · Permis B
<p>Ingénieur en électronique et systèmes embarqués et étudiant en Master 2 à Epitech Lille, je recherche un stage de fin d’études de six mois en développement logiciel.</p>
<h2>Expériences professionnelles</h2>${entries(jobs)}
<h2>Compétences techniques</h2>
${skills.map(([label, list]) => "<div><b>" + label + "</b> · " + list + "</div>").join("")}
<h2>Projets</h2>
${cvProjects.map(([name, desc, stack]) => "<section><b>" + name + "</b> · " + desc + "<div>" + stack + "</div></section>").join("")}
<h2>Formation</h2>${entries(education)}
<h2>Certification et langues</h2>
<b>IBM</b> · DevOps and Software Engineering (Coursera)<br>
<b>Français</b> · Bilingue &nbsp; <b>Anglais</b> · Professionnel
</html>`);
const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
if (pdf.toString("latin1").match(/\/Type \/Page\b/g)?.length !== 1)
  throw Error("Check CV pagination");
await mkdir(".local-cv", { recursive: true });
await writeFile(".local-cv/CV_Ayoub_MAARAD.pdf", pdf);
await browser.close();
