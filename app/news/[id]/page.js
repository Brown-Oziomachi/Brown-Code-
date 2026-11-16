"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Link as LinkIcon } from "lucide-react";
import Footer from "@/components/footer";

const createSlug = (title) =>
    title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const extractIdFromSlug = (slug) => {
    const parts = slug.split("--");
    return parts.length > 1 ? parts[parts.length - 1] : slug;
};

const createFullSlug = (title, id) => `${createSlug(title)}--${id}`;

const BlogDisplay = ({ body }) => {
    const isHTML = /<\/?[a-z][\s\S]*>/i.test(body || "");
    const html = isHTML ? body : (body || "").replace(/\n/g, "<br />");
    return <div className="nw-body" dangerouslySetInnerHTML={{ __html: html }} />;
};

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Noto+Serif:ital,wght@0,400;0,500;1,400&family=Inter:wght@400;500;600&display=swap');

.nw-page {
    --bg: #ffffff; --bg-2: #f4f7fa; --line: #dde3ea; --line-2: #b9c4cf; --hover: #eef3f7;
    --ink: #0f1720; --ink-2: #46505c; --ink-3: #6b7682;
    --blue: #0a84c6; --navy: #0a3d62; --navy-2: #0d5183; --on-blue: #04121c; --sky: #8fd4f7;
    --head: 'Archivo', 'Inter', system-ui, sans-serif;
    --serif: 'Noto Serif', Georgia, serif;
    --sans: 'Inter', system-ui, sans-serif;
    background: var(--bg); color: var(--ink-2); font-family: var(--sans); min-height: 100vh;
}
.nw-page *, .nw-page *::before, .nw-page *::after { box-sizing: border-box; }
.nw-page h1, .nw-page h2, .nw-page h3, .nw-page p { margin: 0; }
:where(.nw-page a) { color: inherit; text-decoration: none; }
.nw-wrap { max-width: 1240px; margin: 0 auto; padding: 0 28px; }

/* Centered states */
.nw-center { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; padding: 24px; text-align: center; }
.nw-center__label { font-family: var(--head); font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink-3); }
.nw-center__title { font-family: var(--head); font-weight: 800; font-size: 32px; color: var(--ink); text-transform: uppercase; }

/* Buttons */
.nw-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-family: var(--head); font-size: 12px; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; padding: 11px 18px; border: 1px solid var(--line-2); border-radius: 6px; background: transparent; color: var(--ink); cursor: pointer; transition: background 0.15s, border-color 0.15s; }
.nw-btn:hover { background: var(--hover); border-color: var(--blue); }
.nw-btn--solid { background: var(--navy); border-color: var(--navy); color: #fff; }
.nw-btn--solid:hover { background: var(--navy-2); border-color: var(--navy-2); }

/* Back row */
.nw-back { max-width: 760px; margin: 0 auto; padding: 36px 24px 0; }
@media (max-width: 640px) { .nw-back { padding: 24px 18px 0; } }

/* Article */
.nw-article { max-width: 760px; margin: 0 auto; padding: 24px 24px 80px; }
@media (max-width: 640px) { .nw-article { padding: 20px 18px 56px; } }

.nw-chip { display: inline-block; font-family: var(--head); font-size: 10.5px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; background: var(--navy); color: var(--sky); padding: 5px 11px; border-radius: 4px; }
.nw-eyebrow { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin-bottom: 20px; }
.nw-readtime { display: inline-flex; align-items: center; gap: 6px; font-family: var(--head); font-size: 12px; font-weight: 500; color: var(--ink-3); }

.nw-title { font-family: var(--head); font-weight: 800; font-size: clamp(30px, 4.8vw, 50px); line-height: 1.08; letter-spacing: -0.02em; color: var(--ink); }

.nw-meta { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-top: 26px; padding: 14px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); font-family: var(--head); font-size: 12.5px; font-weight: 500; color: var(--ink-3); }
.nw-meta__tag { background: var(--blue); color: var(--on-blue); padding: 2px 8px; border-radius: 4px; font-weight: 700; letter-spacing: 0.08em; font-size: 11px; }
.nw-meta__dot { width: 4px; height: 4px; border-radius: 50%; background: var(--ink-3); }

.nw-share { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin: 22px 0 30px; }
.nw-share__label { font-family: var(--head); font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-3); margin-right: 4px; }
.nw-share__btn { display: inline-flex; align-items: center; gap: 6px; font-family: var(--head); font-size: 12px; font-weight: 600; padding: 8px 14px; border: 1px solid var(--line-2); border-radius: 6px; background: #fff; color: var(--ink); cursor: pointer; transition: background 0.15s, border-color 0.15s; }
.nw-share__btn:hover { background: var(--hover); border-color: var(--blue); }
.nw-share__btn--on { background: var(--blue); border-color: var(--blue); color: var(--on-blue); }

.nw-dek { font-family: var(--serif); font-size: clamp(16px, 1.8vw, 19px); line-height: 1.75; color: var(--ink-2); border-left: 3px solid var(--blue); padding-left: 18px; margin-bottom: 30px; }

.nw-figure { margin: 0 0 36px; border: 1px solid var(--line); border-radius: 8px; background: var(--bg-2); overflow: hidden; }
.nw-figure img { width: 100%; height: auto; display: block; }
.nw-figure figcaption { font-family: var(--head); font-size: 12px; color: var(--ink-3); padding: 10px 14px; border-top: 1px solid var(--line); background: #fff; }

/* Body prose */
.nw-body { font-family: var(--serif); font-size: 17px; line-height: 1.9; color: var(--ink-2); padding-bottom: 40px; margin-bottom: 40px; border-bottom: 1px solid var(--line); overflow-wrap: anywhere; }
.nw-body h1, .nw-body h2, .nw-body h3 { font-family: var(--head); font-weight: 800; color: var(--ink); margin: 40px 0 14px; line-height: 1.22; letter-spacing: -0.01em; }
.nw-body h1 { font-size: 30px; }
.nw-body h2 { font-size: 26px; }
.nw-body h3 { font-size: 21px; }
.nw-body p { margin-bottom: 22px; }
.nw-body a { color: var(--blue); font-weight: 500; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; }
.nw-body a:hover { background: var(--hover); }
.nw-body img { max-width: 100%; height: auto; border: 1px solid var(--line); border-radius: 8px; margin: 20px 0; display: block; }
.nw-body blockquote { font-style: italic; font-size: 20px; line-height: 1.65; color: var(--ink); border-left: 5px solid var(--blue); background: var(--bg-2); border-radius: 0 8px 8px 0; padding: 22px 26px; margin: 34px 0; }
.nw-body ul, .nw-body ol { padding-left: 22px; margin-bottom: 22px; }
.nw-body li { margin-bottom: 8px; }
.nw-body li::marker { color: var(--blue); font-weight: 700; }
.nw-body strong { color: var(--ink); font-weight: 500; }
.nw-body pre { background: #0b1b29; color: #e6eef5; border-radius: 8px; padding: 16px 18px; overflow-x: auto; font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, monospace; font-size: 13.5px; line-height: 1.7; margin: 0 0 22px; }
.nw-body code { font-family: 'JetBrains Mono', 'Fira Code', ui-monospace, monospace; font-size: 0.9em; background: var(--bg-2); padding: 1px 6px; border-radius: 4px; }
.nw-body pre code { background: none; padding: 0; }
.nw-body table { width: 100%; border-collapse: collapse; margin: 0 0 22px; font-size: 15px; display: block; overflow-x: auto; }
.nw-body th, .nw-body td { border: 1px solid var(--line); padding: 8px 12px; text-align: left; }
.nw-body th { background: var(--navy); color: #fff; font-family: var(--head); }

/* Subscribe CTA */
.nw-subscribe { background: var(--navy); border-radius: 10px; padding: 40px; text-align: center; }
@media (max-width: 640px) { .nw-subscribe { padding: 28px 20px; } }
.nw-subscribe__title { font-family: var(--head); font-weight: 800; font-size: 28px; color: #fff; text-transform: uppercase; margin-bottom: 8px; }
.nw-subscribe__desc { font-family: var(--serif); font-size: 15px; line-height: 1.75; color: #cfe3f1; max-width: 380px; margin: 0 auto 22px; }
.nw-subscribe .nw-btn--solid { background: var(--blue); border-color: var(--blue); color: var(--on-blue); }
.nw-subscribe .nw-btn--solid:hover { background: #fff; border-color: #fff; color: var(--navy); }

/* Related */
.nw-related { padding-bottom: 80px; }
.nw-head { padding-bottom: 22px; border-bottom: 1px solid var(--line); margin-bottom: 32px; }
.nw-kicker { font-family: var(--head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); margin-bottom: 10px; }
.nw-h2 { font-family: var(--head); font-weight: 800; font-size: clamp(28px, 4vw, 40px); line-height: 1.1; letter-spacing: -0.01em; color: var(--ink); text-transform: uppercase; }

.nw-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
@media (max-width: 900px) { .nw-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 600px) { .nw-grid { grid-template-columns: 1fr; } }

.nw-card { display: flex; flex-direction: column; background: #fff; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s; }
.nw-card:hover { border-color: var(--blue); box-shadow: 0 10px 24px rgba(15,23,32,0.08); transform: translateY(-3px); }
.nw-card__img-wrap { height: 160px; background: var(--bg-2); border-bottom: 1px solid var(--line); overflow: hidden; flex-shrink: 0; }
.nw-card__img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s; }
.nw-card:hover .nw-card__img { transform: scale(1.04); }
.nw-card__ph { width: 100%; height: 100%; background: linear-gradient(135deg, var(--navy), var(--bg-2)); }
.nw-card__body { padding: 18px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
.nw-card__cat { align-self: flex-start; font-family: var(--head); font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; background: var(--navy); color: var(--sky); padding: 3px 8px; border-radius: 4px; }
.nw-card__title { font-family: var(--head); font-weight: 700; font-size: 18px; line-height: 1.3; color: var(--ink); }
.nw-card:hover .nw-card__title { color: var(--blue); }
.nw-card__preview { font-family: var(--serif); font-size: 13.5px; line-height: 1.7; color: var(--ink-2); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.nw-card__meta { margin-top: auto; padding-top: 8px; display: flex; align-items: center; gap: 8px; font-family: var(--head); font-size: 11.5px; font-weight: 500; color: var(--ink-3); }
.nw-card__dot { width: 4px; height: 4px; border-radius: 50%; background: var(--ink-3); }

@media (max-width: 640px) { .nw-wrap { padding-left: 18px; padding-right: 18px; } }
.nw-page :focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .nw-page * { transition: none !important; } }
`;

export default function NewsDetails() {
    const { id: slugParam } = useParams();
    const router = useRouter();
    const [article, setArticle] = useState(null);
    const [relatedArticles, setRelatedArticles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [firebaseReady, setFirebaseReady] = useState(false);
    const [readingTime, setReadingTime] = useState(0);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        import("@/config/firebase.config2")
            .then(() => setFirebaseReady(true))
            .catch(() => setIsLoading(false));
    }, []);

    useEffect(() => {
        if (article?.body) {
            const words = article.body.replace(/<[^>]+>/g, " ").split(/\s+/).length;
            setReadingTime(Math.max(1, Math.ceil(words / 200)));
        }
    }, [article]);

    useEffect(() => {
        if (!slugParam || !firebaseReady) return;
        setIsLoading(true);
        const load = async () => {
            try {
                const { db2 } = await import("@/config/firebase.config2");
                const { doc, getDoc } = await import("firebase/firestore");
                const docId = extractIdFromSlug(slugParam);
                const snap = await getDoc(doc(db2, "blogs", docId));
                if (snap.exists()) setArticle({ id: docId, ...snap.data() });
            } catch (e) { console.error(e); }
            finally { setIsLoading(false); }
        };
        load();
    }, [slugParam, firebaseReady]);

    useEffect(() => {
        if (article && slugParam && !slugParam.includes("--")) {
            router.replace(`/news/${createFullSlug(article.title, article.id)}`);
        }
    }, [article, slugParam, router]);

    useEffect(() => {
        if (!article || !firebaseReady) return;
        const load = async () => {
            try {
                const { db2 } = await import("@/config/firebase.config2");
                const { collection, getDocs } = await import("firebase/firestore");
                const snap = await getDocs(collection(db2, "blogs"));
                const all = snap.docs
                    .map((d) => ({ id: d.id, ...d.data() }))
                    .filter((a) => a.id !== article.id && !a.isVideo)
                    .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
                setRelatedArticles(all.slice(0, 6));
            } catch (e) { console.error(e); }
        };
        load();
    }, [article, firebaseReady]);

    const handleCopyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.prompt("Copy this link:", window.location.href);
        }
    };

    const formatDate = (ts) => {
        if (!ts) return "";
        try {
            const d = typeof ts.toDate === "function" ? ts.toDate() : new Date(ts.seconds * 1000);
            return d.toLocaleDateString("en-US", { day: "2-digit", month: "long", year: "numeric" });
        } catch { return ""; }
    };

    if (!firebaseReady || isLoading) {
        return (
            <>
                <style>{CSS}</style>
                <div className="nw-page">
                    <div className="nw-center">
                        <span className="nw-center__label">Loading news…</span>
                    </div>
                </div>
            </>
        );
    }

    if (!article) {
        return (
            <>
                <style>{CSS}</style>
                <div className="nw-page">
                    <div className="nw-center">
                        <span className="nw-chip">404</span>
                        <span className="nw-center__title">Article not found</span>
                        <Link href="/" className="nw-btn nw-btn--solid">
                            <ArrowLeft size={13} /> Return home
                        </Link>
                    </div>
                </div>
            </>
        );
    }

    const pageUrl = typeof window !== "undefined" ? window.location.href : "";
    const encodedUrl = encodeURIComponent(pageUrl);

    return (
        <>
            <style>{CSS}</style>

            <div className="nw-page">
                {/* Back to all news */}
                <div className="nw-back">
                    <Link href="/tech-news" className="nw-btn">
                        <ArrowLeft size={13} /> All news
                    </Link>
                </div>

                {/* Article */}
                <article className="nw-article">
                    <div className="nw-eyebrow">
                        <span className="nw-chip">{article.category || "Technology"}</span>
                        {readingTime > 0 && (
                            <span className="nw-readtime"><Clock size={12} /> {readingTime} min read</span>
                        )}
                    </div>

                    <h1 className="nw-title">{article.title}</h1>

                    <div className="nw-meta">
                        <span className="nw-meta__tag">NEWS</span>
                        <span className="nw-meta__dot" />
                        <span>{formatDate(article.createdAt)}</span>
                    </div>

                    <div className="nw-share">
                        <span className="nw-share__label">Share</span>
                        <a
                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                            target="_blank" rel="noopener noreferrer"
                            className="nw-share__btn"
                        >
                            Facebook
                        </a>
                        <a
                            href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(article.title)}`}
                            target="_blank" rel="noopener noreferrer"
                            className="nw-share__btn"
                        >
                            𝕏 Twitter
                        </a>
                        <button className={`nw-share__btn${copied ? " nw-share__btn--on" : ""}`} onClick={handleCopyLink}>
                            <LinkIcon size={12} /> {copied ? "Copied!" : "Copy link"}
                        </button>
                    </div>

                    {article.subtitle && <p className="nw-dek">{article.subtitle}</p>}

                    {article.imageUrl && (
                        <figure className="nw-figure">
                            <img src={article.imageUrl} alt={article.title} />
                            {article.imageCaption && <figcaption>{article.imageCaption}</figcaption>}
                        </figure>
                    )}

                    <BlogDisplay body={article.body} />

                    <section className="nw-subscribe">
                        <h2 className="nw-subscribe__title">Stay informed</h2>
                        <p className="nw-subscribe__desc">
                            Get the latest news and analysis delivered to your inbox.
                        </p>
                        <a
                            href="https://thecyclopedia.substack.com/subscribe"
                            target="_blank" rel="noopener noreferrer"
                            className="nw-btn nw-btn--solid"
                        >
                            Subscribe <ArrowUpRight size={12} />
                        </a>
                    </section>
                </article>

                {/* Related */}
                {relatedArticles.length > 0 && (
                    <div className="nw-wrap nw-related">
                        <div className="nw-head">
                            <div className="nw-kicker">Keep reading</div>
                            <h2 className="nw-h2">Related news</h2>
                        </div>
                        <div className="nw-grid">
                            {relatedArticles.map((r) => (
                                <Link key={r.id} href={`/news/${createFullSlug(r.title, r.id)}`} className="nw-card">
                                    <div className="nw-card__img-wrap">
                                        {r.imageUrl
                                            ? <img src={r.imageUrl} alt={r.title} className="nw-card__img" loading="lazy" onError={(e) => (e.target.style.display = "none")} />
                                            : <div className="nw-card__ph" />
                                        }
                                    </div>
                                    <div className="nw-card__body">
                                        <span className="nw-card__cat">{r.category || "Technology"}</span>
                                        <h3 className="nw-card__title">{r.title}</h3>
                                        {r.subtitle && <p className="nw-card__preview">{r.subtitle}</p>}
                                        <div className="nw-card__meta">
                                            <span>NEWS</span>
                                            <span className="nw-card__dot" />
                                            <span>{formatDate(r.createdAt)}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                <Footer />
            </div>
        </>
    );
}