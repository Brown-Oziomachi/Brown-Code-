"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CATEGORY_LABELS, getCategoryKey } from "@/lib/blogCategories";
import { articles } from "@/app/data/article";

const TECHNICAL_SLUGS = [
    "moving-from-social-media-to-digital-asset",
    "importance-of-a-personal-portfolio",
    "why-branding-matters-online",
    "power-of-ecommerce-global-sales",
    "building-trust-online-cro",
    "why-website-speed-matters",
    "content-marketing-winning-with-value",
    "how-users-help-ai-companies-make-billions",
    "smart-automation-business-autopilot",
    "cybersecurity-essentials-online-business",
    "how-to-build-your-first-website",
    "seo-fundamentals-getting-found",
    "content-marketing-personal-brands",
    "networking-digital-era",
    "data-driven-decisions-web-analytics",
];

/* 1 featured + SIDE_COUNT in the right list + MORE_COUNT underneath */
const SIDE_COUNT = 4;
const MORE_COUNT = 6;
const TOTAL = 1 + SIDE_COUNT + MORE_COUNT;

const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};

/* Image with a clean fallback instead of a blank hole */
function Cover({ src, alt }) {
    const [failed, setFailed] = useState(false);
    if (!src || failed) return <div className="ra-ph" aria-hidden="true" />;
    return (
        <img
            src={src}
            alt={alt}
            className="ra-img"
            loading="lazy"
            onError={() => setFailed(true)}
        />
    );
}

/* One compact row: thumbnail + category + title + byline */
function Row({ article }) {
    const date = formatDate(article.datePublished);
    return (
        <Link href={`/blog/${article.slug}`} className="ra-row">
            <div className="ra-row__media">
                <Cover src={article.image} alt={article.title} />
            </div>
            <div className="ra-row__body">
                <span className="ra-kick">{CATEGORY_LABELS[getCategoryKey(article)]}</span>
                <h3 className="ra-row__title">{article.title}</h3>
                <p className="ra-by">
                    By {article.postedBy || "Sir Brown AD"}
                    {date && <span> · {date}</span>}
                </p>
            </div>
        </Link>
    );
}

export default function RelatedArticles({ currentSlug }) {
    const [displayArticles, setDisplayArticles] = useState([]);

    useEffect(() => {
        const filtered = articles.filter((a) => a.slug !== currentSlug);
        const isTech = TECHNICAL_SLUGS.includes(currentSlug);
        const same = filtered.filter((a) =>
            isTech ? TECHNICAL_SLUGS.includes(a.slug) : !TECHNICAL_SLUGS.includes(a.slug)
        );
        const shuffle = (list) => [...list].sort(() => 0.5 - Math.random());

        // Same-topic posts first, then fill up from the rest if there aren't enough
        const picked = shuffle(same);
        if (picked.length < TOTAL) {
            const extra = shuffle(filtered.filter((a) => !same.includes(a)));
            picked.push(...extra);
        }
        setDisplayArticles(picked.slice(0, TOTAL));
    }, [currentSlug]);

    if (displayArticles.length === 0) return null;

    const [featured, ...rest] = displayArticles;
    const sideList = rest.slice(0, SIDE_COUNT);
    const moreList = rest.slice(SIDE_COUNT);

    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Noto+Serif:wght@400;500&family=Inter:wght@400;500;600&display=swap');

                .ra-section {
                    --bg: #ffffff; --bg-2: #f4f7fa; --line: #dde3ea; --line-2: #b9c4cf; --hover: #eef3f7;
                    --ink: #0f1720; --ink-2: #46505c; --ink-3: #6b7682;
                    --blue: #0a84c6; --navy: #0a3d62; --navy-2: #0d5183;
                    --head: 'Archivo', 'Inter', system-ui, sans-serif;
                    --sans: 'Inter', system-ui, sans-serif;
                    max-width: 1120px;
                    margin: 0 auto;
                    padding: 48px 24px 64px;
                    border-top: 1px solid var(--line);
                    background: var(--bg);
                    color: var(--ink);
                    font-family: var(--sans);
                }
                .ra-section *, .ra-section *::before, .ra-section *::after { box-sizing: border-box; }
                .ra-section h2, .ra-section h3, .ra-section p { margin: 0; }
                .ra-section a { color: inherit; text-decoration: none; }

                .ra-heading { font-family: var(--head); font-weight: 800; font-size: clamp(26px, 3.4vw, 36px); line-height: 1.1; letter-spacing: -0.01em; text-transform: uppercase; color: var(--ink); padding-bottom: 20px; border-bottom: 1px solid var(--line); margin-bottom: 30px !important; }

                .ra-layout { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 40px; align-items: start; }

                .ra-kick { font-family: var(--head); font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); }
                .ra-by { font-family: var(--head); font-size: 12px; font-weight: 600; color: var(--ink-3); }
                .ra-by span { font-weight: 500; }

                .ra-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.45s ease; }
                .ra-ph { width: 100%; height: 100%; background: repeating-linear-gradient(45deg, #f4f7fa, #f4f7fa 6px, #eef3f7 6px, #eef3f7 12px); }

                /* Featured (left) */
                .ra-feature { display: flex; align-items: center; gap: 18px; }
                .ra-feature__media { width: 52%; aspect-ratio: 1 / 1.05; flex-shrink: 0; overflow: hidden; border-radius: 8px; background: var(--bg-2); }
                .ra-feature:hover .ra-img { transform: scale(1.04); }
                .ra-feature__body { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
                .ra-feature__title { font-family: var(--head); font-weight: 700; font-size: clamp(22px, 2.5vw, 30px); line-height: 1.18; letter-spacing: -0.01em; color: var(--ink); display: -webkit-box; -webkit-line-clamp: 5; -webkit-box-orient: vertical; overflow: hidden; }
                .ra-feature:hover .ra-feature__title { color: var(--blue); }

                /* Rows (right list + "More stories") */
                .ra-list { border-top: 1px solid var(--line); }
                .ra-row { display: flex; gap: 14px; align-items: center; padding: 14px 8px; border-bottom: 1px solid var(--line); transition: background 0.15s; }
                .ra-row:hover { background: var(--hover); }
                .ra-row__media { width: 92px; height: 78px; flex-shrink: 0; overflow: hidden; border-radius: 6px; background: var(--bg-2); }
                .ra-row:hover .ra-img { transform: scale(1.06); }
                .ra-row__body { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
                .ra-row__title { font-family: var(--head); font-weight: 600; font-size: 16.5px; line-height: 1.3; color: var(--ink); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
                .ra-row:hover .ra-row__title { color: var(--blue); text-decoration: underline; text-underline-offset: 3px; }

                /* More stories */
                .ra-morewrap { margin-top: 48px; }
                .ra-subheading { font-family: var(--head); font-weight: 700; font-size: 19px; line-height: 1.1; text-transform: uppercase; color: var(--ink); margin-bottom: 18px !important; }
                .ra-morelist { display: grid; grid-template-columns: 1fr 1fr; column-gap: 40px; border-top: 1px solid var(--line); }

                .ra-section .ra-viewall { margin-top: 32px; display: inline-flex; align-items: center; gap: 8px; font-family: var(--head); font-size: 13px; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; background: var(--navy); color: #fff; border: 1px solid var(--navy); border-radius: 6px; padding: 14px 22px; transition: background 0.15s, border-color 0.15s; }
                .ra-section .ra-viewall:hover { background: var(--navy-2); border-color: var(--navy-2); }

                .ra-section a:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }

                @media (max-width: 900px) {
                    .ra-layout { grid-template-columns: minmax(0, 1fr); gap: 32px; }
                    .ra-morelist { grid-template-columns: 1fr; }
                    .ra-morewrap { margin-top: 36px; }
                }
                @media (max-width: 560px) {
                    .ra-section { padding: 32px 18px 52px; }
                    .ra-feature { flex-direction: column; align-items: stretch; }
                    .ra-feature__media { width: 100%; aspect-ratio: 16 / 10; }
                    .ra-row__media { width: 80px; height: 70px; }
                    .ra-row__title { font-size: 15.5px; }
                    .ra-section .ra-viewall { width: 100%; justify-content: center; }
                }
                @media (prefers-reduced-motion: reduce) { .ra-img, .ra-row { transition: none !important; } }
            `}</style>

            <section className="ra-section" aria-label="Related articles">
                <h2 className="ra-heading">Continue reading</h2>

                <div className="ra-layout">
                    {/* Featured */}
                    <Link href={`/blog/${featured.slug}`} className="ra-feature">
                        <div className="ra-feature__media">
                            <Cover src={featured.image} alt={featured.title} />
                        </div>
                        <div className="ra-feature__body">
                            <span className="ra-kick">{CATEGORY_LABELS[getCategoryKey(featured)]}</span>
                            <h3 className="ra-feature__title">{featured.title}</h3>
                            <p className="ra-by">
                                By {featured.postedBy || "Sir Brown AD"}
                                {formatDate(featured.datePublished) && (
                                    <span> · {formatDate(featured.datePublished)}</span>
                                )}
                            </p>
                        </div>
                    </Link>

                    {/* Right list */}
                    <div className="ra-list">
                        {sideList.map((article) => (
                            <Row key={article.slug} article={article} />
                        ))}
                    </div>
                </div>

                {/* 7 more underneath */}
                {moreList.length > 0 && (
                    <div className="ra-morewrap">
                        <h2 className="ra-subheading">More stories</h2>
                        <div className="ra-morelist">
                            {moreList.map((article) => (
                                <Row key={article.slug} article={article} />
                            ))}
                        </div>
                    </div>
                )}

                <Link href="/blog" className="ra-viewall">View all articles →</Link>
            </section>
        </>
    );
}