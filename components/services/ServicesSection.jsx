// components/services/ServicesSection.jsx
import Link from "next/link";
import ServiceCard from "./ServiceCard";
import "./services.css"; // kept only so ServiceCard keeps its own styles
import { featuredServices, services } from "@/app/data/services";

/**
 * mode="home"  -> intro + featured only, with a "View all services" link (use on the homepage)
 * mode="full"  -> intro + featured + full remaining catalog (use on /services)
 */
export default function ServicesSection({ mode = "home", showNav = true }) {
  const rest = services.filter((s) => !s.featured);

  const normalizeImage = (img) => {
    if (!img || typeof img !== "string") return img;
    if (
      img.startsWith("/") ||
      img.startsWith("http://") ||
      img.startsWith("https://")
    )
      return img;
    return `/${img}`;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Noto+Serif:wght@400;500&family=Inter:wght@400;500;600&display=swap');

        .sx-section {
          --sx-bg: #ffffff; --sx-bg-2: #f4f7fa; --sx-line: #dde3ea; --sx-line-2: #b9c4cf; --sx-hover: #eef3f7;
          --sx-ink: #0f1720; --sx-ink-2: #46505c; --sx-ink-3: #6b7682;
          --sx-blue: #0a84c6; --sx-navy: #0a3d62; --sx-navy-2: #0d5183; --sx-on-blue: #04121c; --sx-sky: #8fd4f7;
          --sx-head: 'Archivo', 'Inter', system-ui, sans-serif;
          --sx-serif: 'Noto Serif', Georgia, serif;
          max-width: 1240px; margin: 0 auto; padding: 0 28px; background: var(--sx-bg);
          color: var(--sx-ink-2); font-family: 'Inter', system-ui, sans-serif;
        }
        .sx-section *, .sx-section *::before, .sx-section *::after { box-sizing: border-box; }
        .sx-section h2, .sx-section h3, .sx-section p { margin: 0; padding: 0; }
        .sx-section a { text-decoration: none; }

        .sx-intro { padding-bottom: 22px; border-bottom: 1px solid var(--sx-line); margin-bottom: 32px; }
        .sx-eyebrow { display: block; font-family: var(--sx-head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sx-blue); margin-bottom: 10px; }
        .sx-heading { font-family: var(--sx-head); font-weight: 800; font-size: clamp(28px, 4vw, 40px); line-height: 1.1; letter-spacing: -0.01em; color: var(--sx-ink); text-transform: uppercase; }
        .sx-sub { margin-top: 14px; max-width: 560px; font-family: var(--sx-serif); font-size: 16px; line-height: 1.8; color: var(--sx-ink-2); }

        .sx-stats { display: grid; grid-template-columns: repeat(3, 1fr); background: var(--sx-navy); border-radius: 10px; overflow: hidden; margin-bottom: 48px; }
        @media (max-width: 700px) { .sx-stats { grid-template-columns: 1fr; } }
        .sx-stat { padding: 28px 24px; border-right: 1px solid rgba(255,255,255,0.15); }
        .sx-stat:last-child { border-right: none; }
        @media (max-width: 700px) { .sx-stat { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.15); } .sx-stat:last-child { border-bottom: none; } }
        .sx-stat__num { display: block; font-family: var(--sx-head); font-weight: 800; font-size: 44px; line-height: 1; color: #fff; }
        .sx-stat__label { display: block; margin-top: 8px; font-family: var(--sx-head); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--sx-sky); }

        .sx-label { font-family: var(--sx-head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sx-blue); margin-bottom: 16px; padding-bottom: 10px; border-bottom: 1px solid var(--sx-line); }
        .sx-label--secondary { margin-top: 56px; }

        .sx-grid { display: grid; gap: 20px; }
        .sx-grid--featured { grid-template-columns: repeat(3, 1fr); }
        .sx-grid--compact { grid-template-columns: repeat(3, 1fr); }
        @media (max-width: 960px) { .sx-grid--featured, .sx-grid--compact { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) { .sx-grid--featured, .sx-grid--compact { grid-template-columns: 1fr; } }

        .sx-banner { margin-top: 40px; display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; padding: 28px 32px; background: #fff; border: 1px solid var(--sx-line); border-left: 4px solid var(--sx-blue); border-radius: 8px; }
        .sx-banner__heading { font-family: var(--sx-head); font-weight: 700; font-size: 22px; line-height: 1.2; color: var(--sx-ink); }
        .sx-banner__sub { margin-top: 6px; max-width: 520px; font-family: var(--sx-serif); font-size: 15px; line-height: 1.75; color: var(--sx-ink-2); }
        .sx-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-family: var(--sx-head); font-size: 13px; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; padding: 14px 22px; border: 1px solid var(--sx-navy); border-radius: 6px; background: var(--sx-navy); color: #fff; transition: background 0.15s, border-color 0.15s; }
        .sx-btn:hover { background: var(--sx-navy-2); border-color: var(--sx-navy-2); }
        .sx-btn--ghost { background: transparent; color: var(--sx-ink); border-color: var(--sx-line-2); }
        .sx-btn--ghost:hover { background: var(--sx-hover); border-color: var(--sx-blue); }

        .sx-footer { margin-top: 28px; display: flex; justify-content: center; }
        .sx-closing { margin: 48px auto 0; max-width: 680px; text-align: center; font-family: var(--sx-serif); font-size: 15px; line-height: 1.85; color: var(--sx-ink-3); }

        @media (max-width: 640px) { .sx-section { padding-left: 18px; padding-right: 18px; } .sx-banner { padding: 22px 18px; } .sx-banner .sx-btn { width: 100%; } }
        .sx-section :focus-visible { outline: 2px solid var(--sx-blue); outline-offset: 2px; }
      `}</style>

      <section className="sx-section" id="services">
        <div className="sx-intro">
          <span className="sx-eyebrow">Services</span>
          <h2 className="sx-heading">What I do</h2>
          <p className="sx-sub">
            Digital work built to hold up under real use — from a first website
            to the infrastructure behind it.
          </p>
        </div>

        <div className="sx-stats">
          <div className="sx-stat">
            <span className="sx-stat__num">{services.length}+</span>
            <span className="sx-stat__label">Services covered</span>
          </div>
          <div className="sx-stat">
            <span className="sx-stat__num">100%</span>
            <span className="sx-stat__label">Custom-built, no themes</span>
          </div>
          <div className="sx-stat">
            <span className="sx-stat__num">1:1</span>
            <span className="sx-stat__label">
              Solo delivery, direct contact
            </span>
          </div>
        </div>

        <div className="sx-label">Featured</div>
        <div className="sx-grid sx-grid--featured">
          {featuredServices.map((service) => (
            <ServiceCard
              key={service.slug}
              service={{ ...service, image: normalizeImage(service.image) }}
            />
          ))}
        </div>

        <div className="sx-banner">
          <div>
            <h3 className="sx-banner__heading">Not sure which service fits?</h3>
            <p className="sx-banner__sub">
              Describe what you&apos;re trying to do and I&apos;ll tell you what
              it actually needs — no obligation.
            </p>
          </div>
          <Link
            href="https://wa.me/2348142995114"
            target="_blank"
            rel="noopener noreferrer"
            className="sx-btn"
          >
            Ask on WhatsApp ↗
          </Link>
        </div>

        {mode === "home" && (
          <div className="sx-footer">
            <Link href="/services" className="sx-btn sx-btn--ghost">
              View all services ↗
            </Link>
          </div>
        )}

        {mode === "full" && rest.length > 0 && (
          <>
            <div className="sx-label sx-label--secondary">More services</div>
            <div className="sx-grid sx-grid--compact">
              {rest.map((service) => (
                <ServiceCard
                  key={service.slug}
                  service={{ ...service, image: normalizeImage(service.image) }}
                  size="compact"
                />
              ))}
            </div>
          </>
        )}

        <p className="sx-closing">
          Every service above is built the same way — deliberately, on a real
          foundation, not assembled from a template and left to hold together on
          its own.
        </p>
      </section>
    </>
  );
}
