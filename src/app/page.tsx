/* eslint-disable @next/next/no-img-element */

const EMAIL = "mouad.ziroudi@gmail.com";

const NAV = [
  ["experience", "Experience"],
  ["work", "Client work"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["education", "Education"],
] as const;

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

const SITES = [
  { slug: "primolegno", year: "2024", name: "Primolegno", kind: "Showcase site", url: "https://primolegno.ma/", w: 1200, h: 750, alt: "Primolegno collections page: a black lacquered door, an oak door and walnut wall panels", text: "A showcase for a luxury joinery brand: doors, wall panels and hotel projects, written for architects." },
  { slug: "medicpro", year: "2024", name: "MedicPro", kind: "Accessible site", url: "https://www.medicpro.ma/", w: 1200, h: 750, alt: "MedicPro page on upper-limb prosthetics with a photo of a smiling patient", text: "An accessible site for a prosthetics and orthotics provider, written for patients and their families." },
  { slug: "artsclinic", year: "2023", name: "Art’s Clinic", kind: "Site and booking", url: "https://artsclinic.evermoredigital.ma/", w: 992, h: 620, alt: "Art’s Clinic home page with its side menu and appointment button", text: "Site and appointment booking for a dental and aesthetic medicine clinic in Casablanca." },
  { slug: "darnjara", year: "2022", name: "Dar Njara", kind: "WooCommerce shop", url: "https://darnjara.ma/", w: 1440, h: 900, alt: "Dar Njara shop with its door categories and a walk-in wardrobe", text: "A WooCommerce shop for doors, wardrobes and kitchens, in French and Arabic." },
  { slug: "touarga", year: "2020", name: "Touarga Club", kind: "Football club site", url: "https://touargaclub.ma/", w: 1440, h: 900, alt: "Touarga Club home page with the next fixture and the last result over a stadium", text: "A football club site with fixtures, results, news and the youth academy." },
];

const PROJECTS = [
  {
    name: "P-Wave Detection",
    stack: "Python, PyTorch",
    url: "https://github.com/mziroudi/P-Wave-Detection",
    text: "A model that detects earthquakes in seismograms. It reached 97.4% accuracy, then I showed it was relying on a shortcut. A classic STA/LTA trigger still raises fewer false alarms, and the write-up says so.",
    img: true,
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

export default function Page() {
  return (
    <div className="shell">
      <a className="skip" href="#main">Skip to content</a>

      <aside className="rail">
        <div className="rail__in">
          <img className="me" src="/me.jpg" width={96} height={108} alt="Portrait of Mouad Ziroudi" />
          <h1>Mouad Ziroudi</h1>
          <p className="role">Product designer and computer engineer. I design in Figma, then build it in WordPress, React or Python.</p>
          <p className="meta">Casablanca, Morocco<br />Arabic · French · English</p>

          <nav className="toc" aria-label="Sections">
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>

          <ul className="links">
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href="https://linkedin.com/in/mouad-ziroudi/">LinkedIn</a></li>
            <li><a href="https://github.com/mziroudi">GitHub</a></li>
            <li><a href="https://medium.com/@mouad.ziroudi/about">Medium</a></li>
          </ul>

          <div className="cv">
            <span className="label">CV (PDF)</span>
            <a href="/cv/Mouad-Ziroudi-CV-product-designer.pdf">Product designer</a>
            <a href="/cv/Mouad-Ziroudi-CV-design-engineer.pdf">Design engineer</a>
            <a href="/cv/Mouad-Ziroudi-CV-ai-product-engineer.pdf">AI product engineer</a>
          </div>
        </div>
      </aside>

      <main id="main" className="main">
        <section className="intro">
          <p>
            I trained as an engineer and work as a designer. For seven years I have taken websites, shops and web products from the first interview to the live site, mostly for clinics, retailers and small companies in Morocco.
          </p>
          <p>
            Lately I also build small AI prototypes in Python and measure them honestly, including when the simple method wins.
          </p>
        </section>

        <section id="experience" aria-labelledby="h-exp">
          <h2 id="h-exp">Experience</h2>
          <ol className="jobs">
            {JOBS.map((j) => (
              <li key={j.org}>
                <p className="when">{j.when}</p>
                <div>
                  <h3>{j.role}, {j.org}</h3>
                  <p className="where">{j.where}</p>
                  <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="work" aria-labelledby="h-work">
          <h2 id="h-work">Client work</h2>
          <ul className="sites">
            {SITES.map((s) => (
              <li key={s.slug}>
                <a href={s.url} className="shot">
                  <img
                    src={`/work/site-${s.slug}.jpg`}
                    srcSet={`/work/site-${s.slug}-1200.jpg 1200w, /work/site-${s.slug}.jpg 2400w`}
                    sizes="(max-width: 900px) 92vw, 320px"
                    width={s.w}
                    height={s.h}
                    alt={s.alt}
                    loading="lazy"
                  />
                </a>
                <div>
                  <h3><a href={s.url}>{s.name}</a></h3>
                  <p className="tag">{s.year} · {s.kind}</p>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" aria-labelledby="h-proj">
          <h2 id="h-proj">Projects on GitHub</h2>
          <ul className="projs">
            {PROJECTS.map((p) => (
              <li key={p.name}>
                <h3><a href={p.url}>{p.name}</a></h3>
                <p className="tag">{p.stack}</p>
                <p>{p.text}</p>
                {p.img && (
                  <img
                    src="/work/pwave.jpg"
                    srcSet="/work/pwave-480.jpg 480w, /work/pwave.jpg 1200w"
                    sizes="(max-width: 900px) 92vw, 560px"
                    width={1200}
                    height={697}
                    alt="Three seismogram traces of a local earthquake with the P-wave and S-wave arrivals marked"
                    loading="lazy"
                  />
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="skills" aria-labelledby="h-skills">
          <h2 id="h-skills">Skills</h2>
          <dl className="skills">
            {SKILLS.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>

        <section id="education" aria-labelledby="h-edu">
          <h2 id="h-edu">Education and certificates</h2>
          <ul className="edu">
            <li><span className="when">2019 – Feb 2020</span><span>Master’s in Application Design and Development Engineering, University of Science and Technology, Settat</span></li>
            <li><span className="when">2016 – 2017</span><span>Bachelor’s in Application Design and Development Engineering, University of Science and Technology, Settat</span></li>
            {CERTS.map(([y, n, o]) => (
              <li key={n}><span className="when">{y}</span><span>{n}, {o}</span></li>
            ))}
          </ul>
        </section>

        <footer className="end">
          <p>Have a project? <a href={`mailto:${EMAIL}?subject=Project`}>{EMAIL}</a></p>
          <p className="small">© 2026 Mouad Ziroudi. Client names and logos belong to their owners.</p>
        </footer>
      </main>
    </div>
  );
}
