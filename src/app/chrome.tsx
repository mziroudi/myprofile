import { Layers, type Layer } from "./layers";
import { Tools } from "./tools";

// The shared editor chrome: toolbar on top, layers panel on the left. Pages put their frames in <main id="main" className="canvas">.
export function Chrome({
  layers,
  file = "Portfolio",
  contactHref = "#contact",
  back,
}: {
  layers: Layer[];
  file?: string;
  contactHref?: string;
  back?: { href: string; label: string };
}) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <Tools />
        <p className="top__file"><span>Mouad Ziroudi</span> / {file}</p>
        <div className="top__right">
          <details className="cv">
            <summary>CV</summary>
            <div className="cv__menu">
              <a href="/cv/Mouad-Ziroudi-CV-product-designer.pdf">Product designer</a>
              <a href="/cv/Mouad-Ziroudi-CV-design-engineer.pdf">Design engineer</a>
              <a href="/cv/Mouad-Ziroudi-CV-ai-product-engineer.pdf">AI product engineer</a>
            </div>
          </details>
          <a className="top__cta" href={contactHref}>Contact</a>
        </div>
      </header>
      <Layers items={layers} back={back} />
    </>
  );
}
