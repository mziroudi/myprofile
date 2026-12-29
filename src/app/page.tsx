/* eslint-disable @next/next/no-img-element */
import type { Layer } from "./layers";
import { Chrome } from "./chrome";
import { CASES } from "@/data/cases";
import { ContactForm } from "./contact-form";

const EMAIL = "mouad.ziroudi@gmail.com";


const JOBS = [
  {
    when: "Jan 2024 – now",
    role: "Senior Product Designer",
    org: "Evermore Digital",
    where: "Casablanca",
    points: [
      "Design client websites and web products from research and flows through Figma prototypes to the built site, including a lot of the React and WordPress work myself.",
      "Gather business requirements and turn them into specs and system designs the team can build from.",
      "Build design systems, style guides and UI libraries so sites for different clients stay consistent.",
    ],
  },
  {
    when: "Mar 2018 – Dec 2023",
    role: "UI/UX Designer and Product Developer",
    org: "MoreCommunication",
    where: "Casablanca",
    points: [
      "Ran user interviews, surveys and usability tests, then turned the findings into wireframes, prototypes and high-fidelity designs in Figma, Sketch and Adobe XD.",
      "Looked after a portfolio of client websites: updates, performance, SEO, content and Google Analytics reporting.",
      "Designed and built a custom B2B platform (2022–23) with engineering, sales and product, and rebranded a professional sports team from logo to website and shop (2021–22).",
    ],
  },
  {
    when: "Jan – Mar 2020",
    role: "Analyst Programmer and Web Integrator",
    org: "Morservs",
    where: "Casablanca",
    points: [
      "Built and maintained web applications in PHP and SOAP with front-end frameworks, and helped launch a new e-commerce platform.",
      "Handled technical support and fixed software issues for clients.",
    ],
  },
];

const SITES = CASES;

type Project = {
  name: string;
  stack: string;
  /** Left out while the repository is private, so nobody lands on a 404. */
  url?: string;
  text: string;
  img?: { src: string; small: string; smallW: number; w: number; h: number; alt: string };
};

const PROJECTS: Project[] = [
  {
    name: "Glioma Segmentation",
    stack: "Python, PyTorch, 3D MRI. Private repository",
    text: "A model that outlines brain tumors in 3D MRI, trained on free GPUs. On grade 4 tumors it held up at two hospitals it had not trained on: average Dice 0.910 in Warsaw and 0.866 in Dallas. Grade 2 and 3 are still weak, at 0.558 in Dallas. A trust score flags doubtful outlines and caught 72 of the 75 poor ones there, though on grade 2 and 3 it flags most patients. A research prototype, not for use on real patients.",
    img: {
      src: "/work/glioma.png",
      small: "/work/glioma-640.png",
      smallW: 640,
      w: 1280,
      h: 940,
      alt: "Scatter chart of 242 Dallas patients: trust score against match with the expert’s outline. Nearly all poor outlines fall in the flagged area, and most grade 4 outlines sit at the trusted, accurate end.",
    },
  },
  {
    name: "P-Wave Detection",
    stack: "Python, PyTorch",
    url: "https://github.com/mziroudi/P-Wave-Detection",
    text: "A model that detects earthquakes in seismograms. It reached 97.4% accuracy, then I showed it was relying on a shortcut. A classic STA/LTA trigger still raises fewer false alarms, and the write-up says so.",
    img: {
      src: "/work/pwave.jpg",
      small: "/work/pwave-480.jpg",
      smallW: 480,
      w: 1200,
      h: 697,
      alt: "Three seismogram traces of a local earthquake with the P-wave and S-wave arrivals marked",
    },
  },
  {
    name: "RAG over SEC filings",
    stack: "Python, retrieval",
    url: "https://github.com/mziroudi/rag",
    text: "Four retrieval setups scored on 50 questions over Apple and NVIDIA filings. The elaborate pipeline lost: plain BM25 reached Recall@10 of 1.00, and adding a reranker dropped it to 0.36.",
  },
  {
    name: "AgentPay",
    stack: "API, Stripe",
    url: "https://github.com/mziroudi/agentpay",
    text: "Middleware between AI agents and Stripe. Each agent gets a budget, large payments wait for a person to approve them, and every request is logged.",
  },
  {
    name: "Hdaya",
    stack: "Desktop, vision",
    url: "https://github.com/mziroudi/hdaya",
    text: "A desktop tutor. Press Ctrl+Space in any app, ask a question, and it reads your screen to answer.",
  },
];

const SKILLS: [string, string][] = [
  ["Design", "Product, UX and UI design · design systems · user research · prototyping · Figma · Miro · Adobe CS · pencil and paper"],
  ["Build", "HTML, CSS, JavaScript · React · WordPress and WooCommerce · Python and PyTorch · SEO · VS Code"],
  ["Working", "Agile · Notion · Trello · UX leadership and strategy · presentation · campaign management · video editing"],
  ["Languages", "Arabic · French · English"],
];

const CERTS = [
  ["2025", "Deep Learning", "NVIDIA"],
  ["2023", "Enterprise Design Thinking Practitioner", "IBM"],
  ["2021", "Google Ads", "Google"],
];

// Claude Academy completion badges. Each links to its public verification page.
const BADGES = [
  { name: "AI Fluency: Framework and foundations", img: "ai-fluency-framework-foundations", id: "99e2ab2a3152012eafab53a52fa0d80d" },
  { name: "Claude Code 101", img: "claude-code-101", id: "9baccab80e6d759380d1ef22d0bd23d8" },
  { name: "Claude 101", img: "claude-101", id: "6d6786fa6a9af60dc5db9b60eeba7598" },
];

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const LAYERS: Layer[] = [
  { id: "top", label: "Hero" },
  { id: "work", label: "Client work", children: SITES.map((s) => ({ id: `site-${s.slug}`, label: s.name })) },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export default function Page() {
  return (
    <>
      <Chrome layers={LAYERS} />

      <main id="main" className="canvas">
        {/* hero */}
        <p className="flabel" aria-hidden="true">Hero</p>
        <section className="frame frame--hero" id="top" aria-label="Introduction">
          <div className="sel">
            <h1 className="name"><span>Mouad</span><span>Ziroudi</span></h1>
            <i className="h h--tl" aria-hidden="true" /><i className="h h--tr" aria-hidden="true" />
            <i className="h h--bl" aria-hidden="true" /><i className="h h--br" aria-hidden="true" />
            <span className="cursor" aria-hidden="true">
              <svg viewBox="0 0 16 20" width="16" height="20"><path d="M1 1l13 7.2-5.6 1.5L6.2 15.8z" fill="currentColor" /></svg>
              <b>Mouad</b>
            </span>
          </div>
          <div className="hero__row">
            <p className="lead">I design websites, shops and web products in Figma, then build them myself in WordPress, React and Python.</p>
            <div className="hero__side">
              <p>Product designer and computer engineer in Casablanca. Working in Arabic, French and English.</p>
            </div>
          </div>
        </section>

        {/* client work: one frame per site, with its details in an inspector like Figma's right panel */}
        <h2 className="sr" id="work">Client work</h2>
        {SITES.map((s) => (
          <div key={s.slug} className="stage">
            <p className="flabel" aria-hidden="true">Client work / {s.name}</p>
            <article className="frame frame--site" id={`site-${s.slug}`}>
              <a className="shotwin" href={s.url} aria-label={`Visit ${s.name}`}>
                <span className="shotwin__bar">{host(s.url)}</span>
                <img
                  src={`/work/site-${s.slug}.jpg`}
                  srcSet={`/work/site-${s.slug}-1200.jpg 1200w, /work/site-${s.slug}.jpg 2400w`}
                  sizes="(max-width: 1000px) 92vw, 760px"
                  width={s.w}
                  height={s.h}
                  alt={s.alt}
                  loading="lazy"
                />
              </a>
              <div className="insp" style={{ "--tint": s.tint } as React.CSSProperties}>
                <h3 className="h3">{s.name}</h3>
                <dl>
                  <div><dt>Type</dt><dd>{s.kind}</dd></div>
                  <div><dt>Year</dt><dd>{s.year}</dd></div>
                  <div><dt>About</dt><dd>{s.text}</dd></div>
                  <div><dt>Brand colour</dt><dd className="swatch"><i aria-hidden="true" />{s.tint.toUpperCase()}</dd></div>
                  <div><dt>Live site</dt><dd><a href={s.url}>{host(s.url)}</a></dd></div>
                </dl>
                {s.study !== false && <a className="insp__cta" href={`/work/${s.slug}`}>Read the case study</a>}
              </div>
            </article>
          </div>
        ))}

        {/* experience */}
        <div className="stage">
          <p className="flabel" aria-hidden="true">Experience</p>
          <section className="frame frame--pad" id="experience" aria-labelledby="h-exp">
            <h2 className="h2" id="h-exp">Experience</h2>
            <ol className="jobs">
              {JOBS.map((j) => (
                <li key={j.org}>
                  <p className="jobs__when">{j.when}</p>
                  <div className="jobs__body">
                    <h3 className="jobs__role">{j.role}</h3>
                    <p className="jobs__org">{j.org}, {j.where}</p>
                    <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* projects */}
        <div className="stage">
          <p className="flabel" aria-hidden="true">Projects</p>
          <section className="frame frame--pad frame--dark" id="projects" aria-labelledby="h-proj">
            <h2 className="h2" id="h-proj">Projects on GitHub</h2>
            <p className="proj__intro">Small AI prototypes, measured honestly. Two of them ended with the simple method beating the clever one, and the write-ups say so.</p>
            <ul className="proj__list">
              {PROJECTS.map((p) => (
                <li key={p.name} className={p.img ? "proj__feat" : undefined}>
                  <div>
                    <h3 className="h3">{p.url ? <a href={p.url}>{p.name}</a> : p.name}</h3>
                    <p className="proj__stack">{p.stack}</p>
                    <p>{p.text}</p>
                  </div>
                  {p.img && (
                    <img
                      src={p.img.src}
                      srcSet={`${p.img.small} ${p.img.smallW}w, ${p.img.src} ${p.img.w}w`}
                      sizes="(max-width: 1000px) 92vw, 560px"
                      width={p.img.w}
                      height={p.img.h}
                      alt={p.img.alt}
                      loading="lazy"
                    />
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* skills */}
        <div className="stage">
          <p className="flabel" aria-hidden="true">Skills</p>
          <section className="frame frame--pad" id="skills" aria-labelledby="h-skills">
            <h2 className="h2" id="h-skills">Skills</h2>
            <dl className="skills">
              {SKILLS.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </section>
        </div>

        {/* education */}
        <div className="stage">
          <p className="flabel" aria-hidden="true">Education</p>
          <section className="frame frame--pad" id="education" aria-labelledby="h-edu">
            <div className="edugrid">
              <div>
                <h2 className="h2" id="h-edu">Education</h2>
                <ul className="edu">
                  <li><b>Master’s</b> in Application Design and Development Engineering, University of Science and Technology, Settat. 2019 to Feb 2020.</li>
                  <li><b>Bachelor’s</b> in Application Design and Development Engineering, University of Science and Technology, Settat. 2016 to 2017.</li>
                </ul>
              </div>
              <div>
                <h2 className="h2">Certificates</h2>
                <ul className="edu">
                  {CERTS.map(([y, n, o]) => (
                    <li key={n}><b>{n}</b>, {o}, {y}.</li>
                  ))}
                </ul>
              </div>
            </div>
            <h3 className="badges__h">Claude Academy badges</h3>
            <ul className="badges">
              {BADGES.map((b) => (
                <li key={b.id}>
                  <a className="badge" href={`https://academy.claude.com/verify/${b.id}`}>
                    <img src={`/badges/${b.img}.png`} width={72} height={72} alt="" loading="lazy" />
                    <span>
                      <b>{b.name}</b>
                      <span className="badge__m">Issued December 2026</span>
                      <span className="badge__v">Verify badge</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* contact */}
        <div className="stage">
          <p className="flabel" aria-hidden="true">Contact</p>
          <footer className="frame frame--pad frame--blue" id="contact">
            <div className="contact__top">
              <div className="contact__left">
                <p className="contact__big">Have a project?</p>
                <a className="contact__mail" href={`mailto:${EMAIL}?subject=Project`}>{EMAIL}</a>
                <p className="contact__where">Casablanca, Morocco. Working in Arabic, French and English.</p>
                <div className="contact__cols">
                  <div>
                    <h2>Download my CV</h2>
                    <a href="/cv/Mouad-Ziroudi-CV-product-designer.pdf">Product designer</a>
                    <a href="/cv/Mouad-Ziroudi-CV-design-engineer.pdf">Design engineer</a>
                    <a href="/cv/Mouad-Ziroudi-CV-ai-product-engineer.pdf">AI product engineer</a>
                  </div>
                  <div>
                    <h2>Elsewhere</h2>
                    <a href="https://linkedin.com/in/mouad-ziroudi/">LinkedIn</a>
                    <a href="https://github.com/mziroudi">GitHub</a>
                    <a href="https://medium.com/@mouad.ziroudi/about">Medium</a>
                  </div>
                </div>
              </div>
              <ContactForm email={EMAIL} />
            </div>
            <p className="contact__fine">© 2026 Mouad Ziroudi. Client names and logos belong to their owners.</p>
          </footer>
        </div>
      </main>
    </>
  );
}
