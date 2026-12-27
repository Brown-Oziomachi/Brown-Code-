import Link from "next/link";
import {
    ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Calendar, MapPin,
} from "lucide-react";
import { articles } from "@/app/data/article";
import { CATEGORY_LABELS, getCategoryKey } from "@/lib/blogCategories";
import Footer from "@/components/footer";

export const metadata = {
    title: "About Sir Brown AD | Full Stack Developer and Publisher in Abuja",
    description:
        "Sir Brown AD is a full stack engineer and publisher in Abuja, Nigeria. He builds Fraud Radar NG and LAN Library, and writes about web security and fraud awareness at browncode.name.ng.",
    openGraph: {
        title: "About Sir Brown AD | Engineer and Publisher",
        description:
            "Full stack engineer and publisher in Abuja building fraud-awareness, marketplace and content platforms.",
        type: "profile",
    },
};

/* ── helpers ─────────────────────────────────────────── */

const getReadingTime = (content) =>
    Math.max(1, Math.ceil((content || "").split(" ").length / 200));

const formatDate = (dateString) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
};

/* ── data ────────────────────────────────────────────── */

const WHATSAPP = "2348142995114";

const projects = [
    { tag: "Fraud awareness", name: "Fraud Radar NG", url: "https://fraudradarng.vercel.app", body: "A Nigerian platform for reporting and checking scams, with a threat registry, a domain safety quiz and agency contacts. Built in Nuxt 4." },
    { tag: "Marketplace", name: "LAN Library", url: "https://learningaccessnetwork.com", body: "A pan-African marketplace for books and academic documents, with seller wallets and Flutterwave payments. Built with Next.js and Firebase." },
];

const clientWork = [
    { name: "YotaPoint", url: "https://yotapoint.com" },
    { name: "TheCyclopedia News", url: "https://www.thecyclopedia.com.ng" },
    { name: "IJ Stitches", url: "https://ij-stitches.vercel.app/main" },
];

const skills = ["React", "Next.js", "Vue", "Nuxt", "Node.js", "Firebase", "Flutterwave", "Web security", "SEO"];

/* ── page ────────────────────────────────────────────── */

export default function AboutMePage() {
    const latest = articles
        .slice()
        .sort((a, b) => (b.datePublished || "").localeCompare(a.datePublished || ""))
        .slice(0, 6);

    const personSchema = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Sir Brown AD",
        jobTitle: "Full Stack Engineer and Publisher",
        url: "https://browncode.name.ng",
        address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
        sameAs: ["https://github.com/Brown-Oziomachi"],
        knowsAbout: ["Next.js", "Nuxt", "React", "Vue", "Node.js", "Firebase", "Web security", "Fraud awareness"],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
            />
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Noto+Serif:wght@400;500&family=Inter:wght@400;500;600&display=swap');

                .ab-page {
                    --bg: #ffffff; --bg-2: #f4f7fa; --card: #ffffff; --line: #dde3ea; --line-2: #b9c4cf;
--hover: #eef3f7;
--ink: #0f1720; --ink-2: #46505c; --ink-3: #6b7682;
--blue: #0a84c6; --navy: #0a3d62; --navy-2: #0d5183; --on-blue: #04121c;
                    --head: 'Archivo', 'Inter', system-ui, sans-serif;
                    --serif: 'Noto Serif', Georgia, serif;
                    --sans: 'Inter', system-ui, sans-serif;
                    background: var(--bg); color: var(--ink-2); font-family: var(--sans); min-height: 100vh;
                }
                .ab-page *, .ab-page *::before, .ab-page *::after { box-sizing: border-box; }
                :where(.ab-page h1, .ab-page h2, .ab-page h3, .ab-page p) { margin: 0; padding: 0; }
                :where(.ab-page a) { color: inherit; text-decoration: none; }
                .ab-wrap { max-width: 1240px; margin: 0 auto; padding: 0 28px; }
                .ab-section { padding-top: 96px; }

                /* Buttons */
                .ab-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-family: var(--head); font-size: 13px; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; padding: 14px 22px; border: 1px solid var(--line-2);border-radius: 6px; background: transparent; color: var(--ink); cursor: pointer; transition: background 0.15s, border-color 0.15s; }
                .ab-btn:hover { background: var(--hover); border-color: var(--blue); }
                .ab-btn--solid { background: var(--navy); border-color: var(--navy); color: #fff; }
                .ab-btn--solid:hover { background: var(--navy-2); border-color: var(--navy-2); }
                .ab-btn--sm { padding: 10px 15px; font-size: 12px; }

                /* Section heads */
                .ab-kicker { font-family: var(--head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); margin-bottom: 10px; }
                .ab-kicker b { font-weight: 700; }
                .ab-h2 { font-family: var(--head); font-weight: 800; font-size: clamp(28px, 4vw, 40px); line-height: 1.1; letter-spacing: -0.01em; color: var(--ink); text-transform: uppercase; }
                .ab-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding-bottom: 22px; border-bottom: 1px solid var(--line); margin-bottom: 32px; }
                .ab-head__note { font-family: var(--serif); font-size: 15px; line-height: 1.7; color: var(--ink-2); max-width: 380px; }

                /* Hero */
.ab-hero { padding-top: 160px; }
                .ab-hero__grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.6fr); gap: 64px; align-items: center; }
                @media (max-width: 880px) { .ab-hero__grid { grid-template-columns: minmax(0, 1fr); gap: 40px; } .ab-hero { padding-top: 140px; } }
                .ab-hero__name { font-family: var(--head); font-weight: 800; font-size: clamp(48px, 9vw, 108px); line-height: 0.96; letter-spacing: -0.03em; color: var(--ink); }
                .ab-hero__name span { color: var(--blue); }
                .ab-hero__role { margin-top: 22px; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 18px; font-family: var(--head); font-size: 13px; font-weight: 500; letter-spacing: 0.04em; color: var(--ink-3); }
                .ab-hero__role span { display: inline-flex; align-items: center; gap: 6px; }
                .ab-hero__dek { margin-top: 24px; max-width: 580px; font-family: var(--serif); font-size: clamp(16px, 1.7vw, 19px); line-height: 1.8; color: var(--ink-2); }
                .ab-hero__dek strong { font-weight: 500; color: var(--ink); }
                .ab-hero__actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }

                .ab-portrait { width: 100%; max-width: 340px; margin-left: auto; }
                @media (max-width: 880px) { .ab-portrait { margin: 0; } }
                .ab-portrait__img { aspect-ratio: 4 / 5; border-radius: 8px; border-bottom: 5px solid var(--blue); background: var(--bg-2); overflow: hidden; }
                .ab-portrait__img img { width: 100%; height: 100%; object-fit: cover; display: block; }

                .ab-chips { display: flex; flex-wrap: wrap; gap: 8px; }
                .ab-chip { font-family: var(--head); font-size: 12px; font-weight: 500; color: #8fd4f7; background: var(--navy); padding: 6px 12px; border-radius: 4px; }
                /* About me */
                .ab-about { display: grid; grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: 56px; align-items: start; }
                @media (max-width: 860px) { .ab-about { grid-template-columns: minmax(0, 1fr); gap: 20px; } }
                .ab-about__text p { font-family: var(--serif); font-size: 17px; line-height: 1.85; }
                .ab-about__text p + p { margin-top: 18px; }
                .ab-about__text .ab-chips { margin-top: 24px; }

                /* Blog */
                .ab-blog { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
                @media (max-width: 960px) { .ab-blog { grid-template-columns: 1fr 1fr; } }
                @media (max-width: 600px) { .ab-blog { grid-template-columns: 1fr; } }
                .ab-post { display: flex; flex-direction: column; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; background: var(--card); transition: border-color 0.2s; }
                .ab-post:hover { border-color: var(--blue); }
                .ab-post__media { aspect-ratio: 16 / 9; background: var(--bg-2); overflow: hidden; }
                .ab-post__media img { width: 100%; height: 100%; object-fit: cover; display: block; }
                .ab-post__body { padding: 18px 20px 20px; }
                .ab-post__cat { font-family: var(--head); font-size: 10.5px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: var(--blue); }
                .ab-post__title { margin-top: 8px !important; font-family: var(--head); font-weight: 600; font-size: 18px; line-height: 1.3; color: var(--ink); }
                .ab-post:hover .ab-post__title { color: var(--blue); }
                .ab-post__meta { margin-top: 10px !important; font-family: var(--head); font-size: 11.5px; color: var(--ink-3); }
                .ab-more { display: flex; justify-content: center; margin-top: 32px; }

                /* Work */
                .ab-work { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
                @media (max-width: 700px) { .ab-work { grid-template-columns: 1fr; } }
                .ab-card { display: block; padding: 26px; border: 1px solid var(--line); border-left: 4px solid var(--blue); border-radius: 8px; transition: background 0.15s; }
                .ab-card:hover { background: var(--hover); }
                .ab-card h3 { display: flex; justify-content: space-between; gap: 12px; margin: 6px 0 8px; font-family: var(--head); font-size: 22px; color: var(--ink); }
                .ab-card p { font-family: var(--serif); font-size: 14.5px; line-height: 1.75; }
                .ab-clients { margin-top: 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 24px; font-family: var(--head); }
                .ab-clients span { font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-3); }
                .ab-clients a { font-weight: 700; font-size: 16px; color: var(--ink); border-bottom: 2px solid var(--blue); }

                /* Contact */
                .ab-cta { margin: 96px 0 72px; background: var(--navy); border-radius: 10px; padding: 44px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 28px; }
                @media (max-width: 640px) { .ab-cta { padding: 30px 22px; } }
                .ab-cta h2 { font-family: var(--head); font-weight: 800; font-size: clamp(26px, 3.4vw, 36px); color: #fff; text-transform: uppercase; }
                .ab-cta p { margin-top: 10px; font-family: var(--serif); font-size: 15px; line-height: 1.7; color: #cfe3f1; max-width: 460px; }
                .ab-cta__actions { display: flex; flex-wrap: wrap; gap: 12px; }
                .ab-cta .ab-btn { border-color: rgba(255,255,255,0.5); color: #fff; }
                .ab-cta .ab-btn:hover { background: rgba(255,255,255,0.12); border-color: #fff; }
                .ab-cta .ab-btn--solid { background: var(--blue); border-color: var(--blue); color: var(--on-blue); }
                .ab-cta .ab-btn--solid:hover { background: #fff; border-color: #fff; }
                .ab-socials { display: flex; gap: 18px; margin-top: 18px; color: #8fd4f7; }

                @media (max-width: 640px) {
                    .ab-wrap { padding-left: 18px; padding-right: 18px; }
                    .ab-section { padding-top: 72px; }
                    .ab-hero__actions .ab-btn { flex: 1 1 100%; }
                }
                .ab-page :focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
                @media (prefers-reduced-motion: reduce) { .ab-page * { transition: none !important; } }
            `}</style>

            <div className="ab-page">
                <main>
                    {/* HERO */}
                    <section className="ab-wrap ab-hero">
                        <div className="ab-hero__grid">
                            <div>
                                <div className="ab-kicker">About me</div>
                                <h1 className="ab-hero__name">Sir Brown <span>AD</span></h1>
                                <p className="ab-hero__role">
                                    <span>Full stack developer and publisher</span>
                                    <span><MapPin size={13} /> Abuja, Nigeria</span>
                                </p>
                                <p className="ab-hero__dek">
                                    I build <strong>web platforms</strong> for Nigeria and Africa, and I write about fraud,
                                    web security and what I learn from shipping real products.
                                </p>
                                <div className="ab-hero__actions">
                                    <Link href="/blog" className="ab-btn ab-btn--solid">
                                        Read my blog <ArrowRight size={13} />
                                    </Link>
                                    <Link href="/bc/contact" className="ab-btn">Contact me</Link>
                                </div>
                            </div>
                            <div className="ab-portrait">
                                <div className="ab-portrait__img">
                                    <img src="/sirb.png" alt="Sir Brown AD" />
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ABOUT */}
                    <section className="ab-wrap ab-section">
                        <div className="ab-about">
                            <h2 className="ab-h2">Who I am</h2>
                            <div className="ab-about__text">
                                <p>
                                    I&apos;m Sir Brown AD, an independent full stack developer. I studied React.js and
                                    Next.js at EarlyCode Institute (2024 to 2025), then kept building with Vue, Nuxt,
                                    Node.js and Firebase.
                                </p>
                                <p>
                                    I run my own products and publish at browncode.name.ng. Building and writing go together
                                    for me: I solve a problem, then explain it so someone else can avoid it.
                                </p>
                                <div className="ab-chips">
                                    {skills.map((k) => <span key={k} className="ab-chip">{k}</span>)}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* BLOG */}
                    {latest.length > 0 && (
                        <section className="ab-wrap ab-section">
                            <div className="ab-head">
                                <div>
                                    <div className="ab-kicker">The blog</div>
                                    <h2 className="ab-h2">Latest articles</h2>
                                </div>
                                <p className="ab-head__note">Free to read.</p>
                            </div>
                            <div className="ab-blog">
                                {latest.map((a) => (
                                    <Link key={a.slug} href={`/blog/${a.slug}`} className="ab-post">
                                        <div className="ab-post__media">
                                            {a.image && <img src={a.image} alt={a.title} loading="lazy" />}
                                        </div>
                                        <div className="ab-post__body">
                                            <span className="ab-post__cat">{CATEGORY_LABELS[getCategoryKey(a)]}</span>
                                            <h3 className="ab-post__title">{a.title}</h3>
                                            <p className="ab-post__meta">
                                                {getReadingTime(a.content)} min read
                                                {formatDate(a.datePublished) ? ` · ${formatDate(a.datePublished)}` : ""}
                                            </p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                            <div className="ab-more">
                                <Link href="/blog" className="ab-btn ab-btn--solid">
                                    View all blogs <ArrowRight size={13} />
                                </Link>
                            </div>
                        </section>
                    )}

                    {/* WORK */}
                    <section className="ab-wrap ab-section">
                        <div className="ab-head">
                            <div>
                                <div className="ab-kicker">My work</div>
                                <h2 className="ab-h2">What I&apos;ve built</h2>
                            </div>
                        </div>
                        <div className="ab-work">
                            {projects.map((p) => (
                                <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="ab-card">
                                    <div className="ab-kicker">{p.tag}</div>
                                    <h3>{p.name} <ArrowUpRight size={18} /></h3>
                                    <p>{p.body}</p>
                                </a>
                            ))}
                        </div>
                        <div className="ab-clients">
                            <span>Also built for clients</span>
                            {clientWork.map((c) => (
                                <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer">{c.name}</a>
                            ))}
                        </div>
                    </section>

                    {/* CONTACT */}
                    <section className="ab-wrap">
                        <div className="ab-cta">
                            <div>
                                <h2>Let&apos;s work together</h2>
                                <p>Websites, payment integrations, security reviews and sponsored articles.</p>
                                <div className="ab-socials">
                                    <a href="https://github.com/Brown-Oziomachi" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
                                    <a href="https://www.linkedin.com/in/brownoziomachi72a5a3229" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
                                    <a href="mailto:browncemmanuel@gmail.com" aria-label="Email"><Mail size={18} /></a>
                                </div>
                            </div>
                            <div className="ab-cta__actions">
                                <a
                                    href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi Sir Brown, I saw your About page and I'd like to talk about a project.")}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="ab-btn ab-btn--solid"
                                >
                                    Chat on WhatsApp
                                </a>
                                <a href="https://cal.com/sir-brown" target="_blank" rel="noopener noreferrer" className="ab-btn">
                                    <Calendar size={13} /> Book a call
                                </a>
                                <Link href="/advertise" className="ab-btn">Advertise</Link>
                            </div>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
}