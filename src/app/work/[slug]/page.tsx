/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Chrome } from "../../chrome";
import type { Layer } from "../../layers";
import { STUDIES, caseBySlug, type Case, type Node } from "@/data/cases";

export const dynamicParams = false;

export function generateStaticParams() {
  return STUDIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = caseBySlug(params.slug);
  if (!c) return {};
  return {
    title: `${c.name}: case study`,
    description: c.text,
    openGraph: { title: `${c.name}: case study`, description: c.text, images: [`/work/site-${c.slug}-1200.jpg`] },
  };
}

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Tree({ nodes }: { nodes: Node[] }) {
  return (
    <ul>
      {nodes.map((n) => (
        <li key={n.label}>
          <span>{n.label}</span>
          {n.kids && <Tree nodes={n.kids} />}
        </li>
      ))}
    </ul>
  );
}

// Each case study is built from whatever sections it has, so a shorter project simply has fewer frames.
function sections(c: Case) {
  const s: { id: string; label: string }[] = [{ id: "top", label: "Overview" }];
  if (c.challenge) s.push({ id: "challenge", label: "Challenge" });
  if (c.audience || c.research) s.push({ id: "research", label: "Audience and research" });
  if (c.strategy) s.push({ id: "strategy", label: "Strategy" });
  if (c.structure) s.push({ id: "structure", label: "Structure" });
  if (c.design) s.push({ id: "design", label: "Design" });
  if (c.build) s.push({ id: "build", label: "How it was built" });
  if (c.decisions) s.push({ id: "decisions", label: "Decisions" });
  if (c.lessons) s.push({ id: "lessons", label: "What I learned" });
  s.push({ id: "next", label: "Next project" });
  return s;
}

export default function CasePage({ params }: { params: { slug: string } }) {
  const c = caseBySlug(params.slug);
  if (!c) notFound();

  const layers: Layer[] = sections(c);
  const i = STUDIES.findIndex((x) => x.slug === c.slug);
  const next = STUDIES[(i + 1) % STUDIES.length];
  const style = { "--tint": c.tint } as React.CSSProperties;

  return (
    <div style={style}>
      <Chrome layers={layers} file={`Case study / ${c.name}`} contactHref="/#contact" back={{ href: "/#work", label: "All work" }} />

      <main id="main" className="canvas">
        <p className="flabel" aria-hidden="true">Overview</p>
        <section className="frame frame--pad cs-hero" id="top" aria-labelledby="cs-title">
          <p className="cs-kind">{c.kind}, {c.year}</p>
          <h1 className="cs-title" id="cs-title">{c.name}</h1>
          <p className="cs-lead">{c.text}</p>
          <dl className="cs-meta">
            {c.meta.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <a className="shotwin cs-shot" href={c.url} aria-label={`Visit ${c.name}`}>
            <span className="shotwin__bar">{host(c.url)}</span>
            <img
              src={`/work/site-${c.slug}.jpg`}
              srcSet={`/work/site-${c.slug}-1200.jpg 1200w, /work/site-${c.slug}.jpg 2400w`}
              sizes="(max-width: 1000px) 92vw, 960px"
              width={c.w}
              height={c.h}
              alt={c.alt}
            />
          </a>
          <a className="insp__cta cs-visit" href={c.url}>Visit the live site</a>
        </section>

        {c.challenge && (
          <div className="stage">
            <p className="flabel" aria-hidden="true">Challenge</p>
            <section className="frame frame--pad" id="challenge" aria-labelledby="h-challenge">
              <h2 className="h2" id="h-challenge">The challenge</h2>
              <p className="cs-intro">{c.challenge.intro}</p>
              <p className="cs-sub">The site had to:</p>
              <ul className="cs-list">{c.challenge.needs.map((n) => <li key={n}>{n}</li>)}</ul>
            </section>
          </div>
        )}

        {(c.audience || c.research) && (
          <div className="stage">
            <p className="flabel" aria-hidden="true">Audience and research</p>
            <section className="frame frame--pad" id="research" aria-labelledby="h-research">
              <h2 className="h2" id="h-research">Who it is for</h2>
              {c.audience && (
                <>
                  <p className="cs-intro">{c.audience.intro}</p>
                  <dl className="cs-groups">
                    {c.audience.groups.map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                </>
              )}
              {c.research && (
                <div className="cs-research">
                  <h3 className="cs-h3">{c.research.title}</h3>
                  <ul className="cs-list">{c.research.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              )}
            </section>
          </div>
        )}

        {c.strategy && (
          <div className="stage">
            <p className="flabel" aria-hidden="true">Strategy</p>
            <section className="frame frame--pad frame--dark" id="strategy" aria-labelledby="h-strategy">
              <h2 className="h2" id="h-strategy">The approach</h2>
              <ul className="cs-principles">
                {c.strategy.map((p) => (
                  <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {c.structure && (
          <div className="stage">
            <p className="flabel" aria-hidden="true">Structure</p>
            <section className="frame frame--pad" id="structure" aria-labelledby="h-structure">
              <h2 className="h2" id="h-structure">How the site is organised</h2>
              <div className="cs-struct">
                <p className="cs-intro">{c.structure.intro}</p>
                <div className="tree" role="group" aria-label={`Site map of ${c.name}`}>
                  <p className="tree__root">{c.name}</p>
                  <Tree nodes={c.structure.tree} />
                </div>
              </div>
            </section>
          </div>
        )}

        {c.design && (
          <div className="stage">
            <p className="flabel" aria-hidden="true">Design</p>
            <section className="frame frame--pad" id="design" aria-labelledby="h-design">
              <h2 className="h2" id="h-design">What I designed</h2>
              <div className="cs-design">
                {c.design.map((d) => (
                  <div key={d.title}>
                    <h3 className="cs-h3">{d.title}</h3>
                    <ul className="cs-list">{d.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {c.build && (
          <div className="stage">
            <p className="flabel" aria-hidden="true">How it was built</p>
            <section className="frame frame--pad" id="build" aria-labelledby="h-build">
              <h2 className="h2" id="h-build">How it was built</h2>
              <ul className="cs-list cs-list--wide">{c.build.map((b) => <li key={b}>{b}</li>)}</ul>
            </section>
          </div>
        )}

        {c.decisions && (
          <div className="stage">
            <p className="flabel" aria-hidden="true">Decisions</p>
            <section className="frame frame--pad" id="decisions" aria-labelledby="h-decisions">
              <h2 className="h2" id="h-decisions">Problems and how I solved them</h2>
              <ul className="cs-qa">
                {c.decisions.map((d) => (
                  <li key={d.problem}>
                    <h3>{d.problem}</h3>
                    <p>{d.answer}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {c.lessons && (
          <div className="stage">
            <p className="flabel" aria-hidden="true">What I learned</p>
            <section className="frame frame--pad" id="lessons" aria-labelledby="h-lessons">
              <h2 className="h2" id="h-lessons">What I learned</h2>
              <ul className="cs-list cs-list--wide">{c.lessons.map((l) => <li key={l}>{l}</li>)}</ul>
            </section>
          </div>
        )}

        <div className="stage">
          <p className="flabel" aria-hidden="true">Next project</p>
          <a className="frame frame--blue cs-next" id="next" href={`/work/${next.slug}`}>
            <div>
              <p className="cs-next__k">Next case study</p>
              <p className="cs-next__name">{next.name}</p>
              <p className="cs-next__t">{next.text}</p>
            </div>
            <img src={`/work/site-${next.slug}-1200.jpg`} width={next.w} height={next.h} alt="" loading="lazy" />
          </a>
          <p className="cs-all"><a href="/#work">Back to all work</a></p>
        </div>
      </main>
    </div>
  );
}
