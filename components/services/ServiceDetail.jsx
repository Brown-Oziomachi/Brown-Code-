// components/services/ServiceDetail.jsx
import Link from "next/link";
import Image from "next/image";

const PROCESS = [
  {
    step: "01",
    title: "Discover",
    body: "Understand the goal, the constraints, and what actually needs to exist.",
  },
  {
    step: "02",
    title: "Plan",
    body: "Scope the work, pick the approach, and set a realistic timeline.",
  },
  {
    step: "03",
    title: "Design",
    body: "Structure and interface decisions made deliberately, not defaulted to.",
  },
  {
    step: "04",
    title: "Develop",
    body: "Built on a clean, maintainable foundation — not just made to work once.",
  },
  {
    step: "05",
    title: "Test",
    body: "Checked across devices, edge cases, and real conditions before launch.",
  },
  {
    step: "06",
    title: "Launch",
    body: "Deployed carefully, with a plan for what happens if something needs to roll back.",
  },
  {
    step: "07",
    title: "Improve",
    body: "Monitored after launch, with fixes and improvements as real usage comes in.",
  },
];

function normalizeImageSrc(value) {
  if (!value) return null;

  if (typeof value === "object") {
    return normalizeImageSrc(value.src ?? value.url);
  }

  if (typeof value !== "string") return null;

  const trimmed = value.trim();
  if (!trimmed) return null;

  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("blob:")
  ) {
    return trimmed;
  }

  return `/${trimmed.replace(/^\.\//, "").replace(/^\//, "")}`;
}

export default function ServiceDetail({ service }) {
  // Falls back to the first few provide titles if provideHighlights isn't
  // set yet, so older service entries still render something beside the image.
  const highlights =
    service.provideHighlights?.length > 0
      ? service.provideHighlights
      : (service.provide
          ?.slice(0, 3)
          .map((item) => (typeof item === "object" ? item.title : item)) ?? []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Noto+Serif:wght@400;500&family=Inter:wght@400;500;600&display=swap');

        .sd-page {
          --bg: #ffffff; --bg-2: #f4f7fa; --card: #ffffff; --line: #dde3ea; --line-2: #b9c4cf; --hover: #eef3f7;
          --ink: #0f1720; --ink-2: #46505c; --ink-3: #6b7682;
          --blue: #0a84c6; --navy: #0a3d62; --navy-2: #0d5183; --on-blue: #04121c; --sky: #8fd4f7;
          --head: 'Archivo', 'Inter', system-ui, sans-serif;
          --serif: 'Noto Serif', Georgia, serif;
          --sans: 'Inter', system-ui, sans-serif;
          background: var(--bg); color: var(--ink-2); font-family: var(--sans); min-height: 100vh;
          padding-bottom: 96px;
        }
        .sd-page *, .sd-page *::before, .sd-page *::after { box-sizing: border-box; }
        .sd-page h1, .sd-page h2, .sd-page h3, .sd-page p, .sd-page ul { margin: 0; padding: 0; }
        :where(.sd-page a) { color: inherit; text-decoration: none; }
        .sd-wrap { max-width: 1240px; margin: 0 auto; padding: 0 28px; }
        .sd-section { padding-top: 96px; }

        /* Buttons */
        .sd-cta { display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-family: var(--head); font-size: 13px; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; padding: 15px 24px; border: 1px solid var(--line-2); border-radius: 6px; background: transparent; color: var(--ink); cursor: pointer; transition: background 0.15s, border-color 0.15s; }
        .sd-cta:hover { background: var(--hover); border-color: var(--blue); }
        .sd-cta--primary { background: var(--navy); border-color: var(--navy); color: #fff; }
        .sd-cta--primary:hover { background: var(--navy-2); border-color: var(--navy-2); }

        /* Section heads */
        .sd-heading { font-family: var(--head); font-weight: 800; font-size: clamp(28px, 4vw, 40px); line-height: 1.1; letter-spacing: -0.01em; color: var(--ink); text-transform: uppercase; padding-bottom: 22px; border-bottom: 1px solid var(--line); margin-bottom: 32px; }
        .sd-body { font-family: var(--serif); font-size: 17px; line-height: 1.9; color: var(--ink-2); max-width: 760px; }

        /* Hero */
        .sd-hero { padding-top: 72px; }
        @media (max-width: 880px) { .sd-hero { padding-top: 40px; } }
        .sd-hero__top { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
        .sd-number { font-family: var(--head); font-size: 12px; font-weight: 700; letter-spacing: 0.08em; background: var(--navy); color: #fff; padding: 4px 11px; border-radius: 4px; }
        .sd-eyebrow { font-family: var(--head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); }
        .sd-headline { font-family: var(--head); font-weight: 800; font-size: clamp(38px, 7vw, 84px); line-height: 1; letter-spacing: -0.03em; color: var(--ink); max-width: 980px; }
        .sd-sub { margin-top: 24px; max-width: 640px; font-family: var(--serif); font-size: clamp(16px, 1.7vw, 19px); line-height: 1.8; color: var(--ink-2); }
        .sd-hero__actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }

        .sd-hero-image { position: relative; margin-top: 56px; height: clamp(220px, 40vw, 480px); border-radius: 8px; border-bottom: 5px solid var(--blue); background: var(--bg-2); overflow: hidden; }

        /* Benefits */
        .sd-benefits { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        @media (max-width: 900px) { .sd-benefits { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 580px) { .sd-benefits { grid-template-columns: 1fr; } }
        .sd-benefit { background: var(--card); border: 1px solid var(--line); border-top: 3px solid var(--blue); border-radius: 8px; padding: 24px; }
        .sd-benefit__title { font-family: var(--head); font-weight: 700; font-size: 20px; line-height: 1.25; color: var(--ink); margin-bottom: 8px; }
        .sd-benefit__body { font-family: var(--serif); font-size: 14.5px; line-height: 1.8; color: var(--ink-2); }

        /* Second image block */
        .sd-second { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 56px; align-items: center; }
        @media (max-width: 900px) { .sd-second { grid-template-columns: minmax(0, 1fr); gap: 28px; } }
        .sd-second__image { position: relative; min-height: 340px; border-radius: 8px; border-bottom: 5px solid var(--blue); background: var(--bg-2); overflow: hidden; }
        .sd-second__heading { font-family: var(--head); font-weight: 800; font-size: clamp(26px, 3.4vw, 36px); line-height: 1.12; letter-spacing: -0.01em; color: var(--ink); margin-bottom: 14px; }
        .sd-second__body { font-family: var(--serif); font-size: 17px; line-height: 1.9; color: var(--ink-2); }

        /* Provide */
        .sd-provide-intro { margin-bottom: 32px; }
        .sd-highlight-layout { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 48px; align-items: center; margin-bottom: 40px; }
        @media (max-width: 900px) { .sd-highlight-layout { grid-template-columns: minmax(0, 1fr); gap: 24px; } }
        .sd-provide-image { position: relative; min-height: 320px; border-radius: 8px; border-bottom: 5px solid var(--blue); background: var(--bg-2); overflow: hidden; }
        .sd-provide-image__overlay { position: absolute; left: 0; right: 0; bottom: 0; padding: 40px 18px 16px; background: linear-gradient(to top, rgba(4,18,28,0.75), rgba(4,18,28,0)); }
        .sd-provide-image__caption { font-family: var(--head); font-weight: 700; font-size: 16px; color: #fff; }
        .sd-highlights { list-style: none; display: flex; flex-direction: column; gap: 16px; }
        .sd-highlights li { display: flex; align-items: flex-start; gap: 12px; font-family: var(--head); font-size: 18px; font-weight: 600; line-height: 1.4; color: var(--ink); }
        .sd-check { width: 24px; height: 24px; flex-shrink: 0; border-radius: 50%; background: var(--blue); color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; margin-top: 1px; }

        .sd-provide-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
        @media (max-width: 900px) { .sd-provide-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 580px) { .sd-provide-grid { grid-template-columns: 1fr; } }
        .sd-provide-card { display: flex; gap: 14px; align-items: flex-start; background: var(--card); border: 1px solid var(--line); border-radius: 8px; padding: 20px; transition: border-color 0.2s; }
        .sd-provide-card:hover { border-color: var(--blue); }
        .sd-provide-card__title { font-family: var(--head); font-weight: 700; font-size: 17px; line-height: 1.3; color: var(--ink); }
        .sd-provide-card__desc { margin-top: 6px; font-family: var(--serif); font-size: 14px; line-height: 1.75; color: var(--ink-2); }

        /* Stack */
        .sd-stack { display: flex; flex-wrap: wrap; gap: 8px; }
        .sd-stack__item { font-family: var(--head); font-size: 13px; font-weight: 500; color: var(--sky); background: var(--navy); padding: 7px 14px; border-radius: 4px; }

        /* Process */
        .sd-process-section { position: relative; margin-top: 96px; background: var(--navy); overflow: hidden; }
        .sd-process-bg { position: absolute; inset: 0; }
        .sd-process-overlay { position: absolute; inset: 0; background: rgba(10,61,98,0.9); }
        .sd-process-content { position: relative; max-width: 1240px; margin: 0 auto; padding: 80px 28px; }
        .sd-process-content .sd-heading { color: #fff; border-bottom-color: rgba(255,255,255,0.2); }
        .sd-process { display: grid; grid-template-columns: repeat(4, 1fr); gap: 28px; }
        @media (max-width: 960px) { .sd-process { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 560px) { .sd-process { grid-template-columns: 1fr; } }
        .sd-process-step { border-top: 1px solid rgba(255,255,255,0.2); padding-top: 18px; }
        .sd-process-num { font-family: var(--head); font-size: 12px; font-weight: 700; letter-spacing: 0.08em; background: var(--blue); color: var(--on-blue); display: inline-block; padding: 4px 11px; border-radius: 4px; margin-bottom: 14px; }
        .sd-process-title { font-family: var(--head); font-weight: 700; font-size: 20px; line-height: 1.25; color: #fff; margin-bottom: 8px; }
        .sd-process-body { font-family: var(--serif); font-size: 14.5px; line-height: 1.75; color: #cfe3f1; }

        /* Testimonial */
        .sd-testimonial { max-width: 820px; }
        .sd-testimonial__quote { font-family: var(--serif); font-style: italic; font-size: clamp(20px, 2.6vw, 26px); line-height: 1.65; color: var(--ink); border-left: 5px solid var(--blue); background: var(--bg-2); border-radius: 0 8px 8px 0; padding: 26px 30px; }
        .sd-testimonial__author { margin-top: 16px; font-family: var(--head); font-weight: 700; font-size: 14px; color: var(--ink); }
        .sd-testimonial__role { font-weight: 500; color: var(--ink-3); }

        /* FAQ */
        .sd-faq { border-top: 1px solid var(--line); max-width: 860px; }
        .sd-faq details { border-bottom: 1px solid var(--line); }
        .sd-faq summary { list-style: none; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 20px 0; font-family: var(--head); font-weight: 600; font-size: 19px; line-height: 1.3; color: var(--ink); }
        .sd-faq summary::-webkit-details-marker { display: none; }
        .sd-faq summary:hover { color: var(--blue); }
        .sd-faq summary::after { content: '+'; font-size: 22px; font-weight: 500; flex-shrink: 0; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--line-2); border-radius: 6px; color: var(--ink); }
        .sd-faq details[open] summary::after { content: '–'; background: var(--navy); border-color: var(--navy); color: #fff; }
        .sd-faq p { padding: 0 48px 22px 0; font-family: var(--serif); font-size: 15.5px; line-height: 1.85; color: var(--ink-2); max-width: 720px; }

        /* Closing CTA */
        .sd-closing { margin-top: 104px; background: var(--navy); border-radius: 10px; padding: 64px 52px; text-align: center; }
        @media (max-width: 800px) { .sd-closing { padding: 40px 22px; } }
        .sd-closing__heading { font-family: var(--head); font-weight: 800; font-size: clamp(30px, 4.6vw, 52px); line-height: 1.05; color: #fff; text-transform: uppercase; }
        .sd-closing__sub { margin: 16px auto 28px; max-width: 540px; font-family: var(--serif); font-size: 16px; line-height: 1.8; color: #cfe3f1; }
        .sd-closing .sd-cta--primary { background: var(--blue); border-color: var(--blue); color: var(--on-blue); }
        .sd-closing .sd-cta--primary:hover { background: #fff; border-color: #fff; color: var(--navy); }

        @media (max-width: 640px) {
          .sd-wrap, .sd-process-content { padding-left: 18px; padding-right: 18px; }
          .sd-section { padding-top: 72px; }
          .sd-hero__actions .sd-cta { flex: 1 1 100%; }
          .sd-process-section { margin-top: 72px; }
          .sd-process-content { padding-top: 56px; padding-bottom: 56px; }
        }
        .sd-page :focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .sd-page * { transition: none !important; } }
      `}</style>

      <article className="sd-page">
        {/* Hero */}
        <section className="sd-wrap sd-hero">
          <div className="sd-hero__top">
            <span className="sd-number">{service.number}</span>
            <span className="sd-eyebrow">{service.hero.eyebrow}</span>
          </div>
          <h1 className="sd-headline">{service.hero.headline}</h1>
          <p className="sd-sub">{service.hero.sub}</p>
          <div className="sd-hero__actions">
            <Link
              href="https://wa.me/2348142995114"
              className="sd-cta sd-cta--primary"
            >
              Start a Project ↗
            </Link>
            <Link href="/bc/projects" className="sd-cta">
              View My Work
            </Link>
          </div>

          {service.image &&
            (() => {
              const imgSrc = normalizeImageSrc(service.image);
              if (!imgSrc) return null;
              return (
                <div className="sd-hero-image">
                  <Image
                    src={imgSrc}
                    alt={service.title}
                    fill={true}
                    sizes="(max-width: 700px) 100vw, (max-width: 1200px) 90vw, 1000px"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                    priority
                  />
                </div>
              );
            })()}
        </section>

        {/* Problem */}
        <section className="sd-wrap sd-section">
          <h2 className="sd-heading">{service.problem.heading}</h2>
          <p className="sd-body">{service.problem.body}</p>
        </section>

        {/* Benefits */}
        <section className="sd-wrap sd-section">
          <h2 className="sd-heading">Why it matters</h2>
          <div className="sd-benefits">
            {service.benefits.map((b) => (
              <div className="sd-benefit" key={b.title}>
                <h3 className="sd-benefit__title">{b.title}</h3>
                <p className="sd-benefit__body">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Second image: photo on one side, short heading and paragraph on the other */}
        {service.secondImage &&
          (() => {
            const secondSrc = normalizeImageSrc(service.secondImage);
            if (!secondSrc) return null;
            return (
              <section className="sd-wrap sd-section sd-second">
                <div className="sd-second__image">
                  <Image
                    src={secondSrc}
                    alt={`${service.title} in practice`}
                    fill={true}
                    sizes="(max-width: 900px) 100vw, 50vw"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </div>
                <div>
                  {service.secondImageHeading && (
                    <h3 className="sd-second__heading">
                      {service.secondImageHeading}
                    </h3>
                  )}
                  {service.secondImageText && (
                    <p className="sd-second__body">{service.secondImageText}</p>
                  )}
                </div>
              </section>
            );
          })()}

        {/* What I provide */}
        <section className="sd-wrap sd-section">
          <h2 className="sd-heading">What I provide</h2>
          <p className="sd-body sd-provide-intro">
            {service.provideIntro ||
              "Everything below is included as part of the engagement — not sold back to you as add-ons."}
          </p>

          {service.provideImage &&
            (() => {
              const provideSrc = normalizeImageSrc(service.provideImage);
              if (!provideSrc) return null;
              return (
                <div className="sd-highlight-layout">
                  <div className="sd-provide-image">
                    <Image
                      src={provideSrc}
                      alt={`What's included in ${service.title}`}
                      fill={true}
                      sizes="(max-width: 900px) 100vw, 40vw"
                      style={{ objectFit: "cover", objectPosition: "center" }}
                    />
                    {service.provideImageCaption && (
                      <div className="sd-provide-image__overlay">
                        <span className="sd-provide-image__caption">
                          {service.provideImageCaption}
                        </span>
                      </div>
                    )}
                  </div>

                  {highlights.length > 0 && (
                    <ul className="sd-highlights">
                      {highlights.map((h) => (
                        <li key={h}>
                          <span className="sd-check" aria-hidden="true">
                            ✓
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })()}

          <div className="sd-provide-grid">
            {service.provide.map((item, i) => {
              const isRich = typeof item === "object" && item !== null;
              const title = isRich ? item.title : item;
              const description = isRich ? item.description : null;

              return (
                <div className="sd-provide-card" key={title + i}>
                  <span className="sd-check" aria-hidden="true">
                    ✓
                  </span>
                  <div>
                    <h3 className="sd-provide-card__title">{title}</h3>
                    {description && (
                      <p className="sd-provide-card__desc">{description}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Stack */}
        {service.stack?.length > 0 && (
          <section className="sd-wrap sd-section">
            <h2 className="sd-heading">Technology</h2>
            <div className="sd-stack">
              {service.stack.map((tech) => (
                <span className="sd-stack__item" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Process: navy band, with an optional background image (service.processImage) */}
        <section className="sd-process-section">
          {service.processImage &&
            (() => {
              const processSrc = normalizeImageSrc(service.processImage);
              if (!processSrc) return null;
              return (
                <div className="sd-process-bg">
                  <Image
                    src={processSrc}
                    alt=""
                    fill={true}
                    sizes="100vw"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                  <div className="sd-process-overlay" />
                </div>
              );
            })()}

          <div className="sd-process-content">
            <h2 className="sd-heading">How I work</h2>
            <div className="sd-process">
              {PROCESS.map((p) => (
                <div className="sd-process-step" key={p.step}>
                  <span className="sd-process-num">{p.step}</span>
                  <h3 className="sd-process-title">{p.title}</h3>
                  <p className="sd-process-body">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial (optional): service.testimonial = { quote, name, role } */}
        {service.testimonial && (
          <section className="sd-wrap sd-section sd-testimonial">
            <p className="sd-testimonial__quote">
              “{service.testimonial.quote}”
            </p>
            <p className="sd-testimonial__author">
              {service.testimonial.name}
              {service.testimonial.role && (
                <span className="sd-testimonial__role">
                  {" "}
                  — {service.testimonial.role}
                </span>
              )}
            </p>
          </section>
        )}

        {/* FAQ (optional): service.faqs = [{ question, answer }, ...] */}
        {service.faqs?.length > 0 && (
          <section className="sd-wrap sd-section">
            <h2 className="sd-heading">Common questions</h2>
            <div className="sd-faq">
              {service.faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="sd-wrap">
          <div className="sd-closing">
            <h2 className="sd-closing__heading">Have a project in mind?</h2>
            <p className="sd-closing__sub">{service.cta}</p>
            <Link
              href="https://wa.me/2348142995114"
              className="sd-cta sd-cta--primary"
            >
              Start a Conversation ↗
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
