import Footer from "@/components/footer";
import Link from "next/link";
import {
    Building2, Church, GraduationCap, Sparkles, Wallet, Eye, Handshake, Wrench,
    MessageCircle, ArrowRight, ArrowUpRight, Check,
} from "lucide-react";
import ImageWithFallback from "@/components/ImageWithFallback";
import ServicesSection from "@/components/services/ServicesSection";
import "@/components/landing/landing.css";

export const metadata = {
    title: "Get a Website Built — Brown Code | Business, Church, School & Portfolio Sites",
    description:
        "Someone thinks you need a website. See starting prices for business, church, school, and portfolio sites — all negotiable — and get in touch directly on WhatsApp.",
    keywords: [
        "website for church Nigeria",
        "website for school Nigeria",
        "business website Abuja",
        "portfolio website developer",
        "affordable website Nigeria",
    ],
    alternates: {
        canonical: "https://browncode.name.ng/get-a-website",
    },
    openGraph: {
        title: "Get a Website Built — Brown Code",
        description: "Starting prices for business, church, school & portfolio websites. Fully negotiable — chat directly on WhatsApp.",
        url: "https://browncode.name.ng/get-a-website",
        images: ["/og-get-a-website.jpg"],
    },
};

const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Brown Code",
    image: "https://browncode.name.ng/logo.png",
    url: "https://browncode.name.ng",
    telephone: "+234-814-299-5114",
    priceRange: "₦150,000 - ₦800,000+",
    address: {
        "@type": "PostalAddress",
        streetAddress: "Kubwa",
        addressLocality: "Abuja",
        addressRegion: "FCT",
        addressCountry: "NG",
    },
    areaServed: [
        { "@type": "AdministrativeArea", name: "Abuja" },
        { "@type": "Country", name: "Nigeria" },
    ],
};

const WA_BASE = "https://wa.me/2348142995114";
const WA_HELLO = `${WA_BASE}?text=Hi%2C%20I%20was%20sent%20this%20page%20and%20I%27d%20like%20to%20talk%20about%20a%20website`;

const AUDIENCES = [
    {
        name: "Business Website", tag: "Companies & Startups", price: "From ₦450,000", icon: <Building2 size={18} />, image: "/eco.jpg",
        blurb: "A site that makes a business look credible and gets found on Google.",
        features: ["Custom design, not a template", "Contact & inquiry forms", "Mobile-first, fast loading", "Local SEO setup"],
    },
    {
        name: "Church Website", tag: "Ministries & Parishes", price: "From ₦400,000", icon: <Church size={18} />, image: "/church.avif",
        blurb: "Sermons, service times, giving, and events — all in one trusted place.",
        features: ["Sermon/media archive", "Service times & events calendar", "Online giving integration", "Live stream embed"],
    },
    {
        name: "School Website", tag: "Schools & Academies", price: "From ₦450,000", icon: <GraduationCap size={18} />, image: "/school.png",
        blurb: "Admissions, news, and a portal parents and students actually use.",
        features: ["Admissions & enrollment forms", "News & announcements section", "Staff/faculty directory", "Parent portal ready"],
    },
    {
        name: "Portfolio Website", tag: "Individuals & Creatives", price: "From ₦250,000", icon: <Sparkles size={18} />, image: "/portfo.jpeg",
        blurb: "A personal site that makes you look serious and easy to hire or book.",
        features: ["Personal brand design", "Project/work showcase", "Resume/CV download", "Contact & social links"],
    },
];

// TRUST STATS: replace the bracketed values with your real numbers
const STATS = [
    { value: "[5]+", label: "Sites shipped" },
    { value: "[3]", label: "Years building" },
    { value: "[2]hr", label: "Avg. reply time" },
    { value: "100%", label: "Fixed-price, no surprises" },
];

const PORTFOLIO = [
    { name: "LAN Library", tag: "Marketplace", image: "/lanlib.png", url: "https://learningaccessnetwork.vercel.app/" },
    { name: "The Cyclopedia News", tag: "Public platform", image: "/the.jpg", url: "https://www.thecyclopedia.com.ng/" },
    { name: "Yotapoint", tag: "Business site", image: "/yota.jpg", url: "http://yotapoint.com/feeds" },
];

// Kept for later: add a testimonials section once you have real quotes
// const TESTIMONIALS = [{ quote: "", name: "", role: "" }];

const GUARANTEES = [
    { icon: <Wallet size={18} />, title: "Fixed price, no surprises", text: "We agree a number before I start. No hourly billing shocks." },
    { icon: <Eye size={18} />, title: "See it before it's live", text: "You test the site on a private staging link before anything goes public." },
    { icon: <Handshake size={18} />, title: "Price is negotiable", text: "Every price on this page is a starting point, not a final quote." },
    { icon: <Wrench size={18} />, title: "Support after launch", text: "You're not left alone once the site is delivered." },
];

const FAQS = [
    { q: "Is the price really negotiable?", a: "Yes. The prices shown are starting points based on typical scope. Once I know exactly what you need, we agree on a final number together." },
    { q: "How long does a website take?", a: "Most business, church, and portfolio sites take 1–3 weeks depending on scope. I'll give you a clear timeline in the initial brief before work starts." },
    { q: "Do I need to pay everything upfront?", a: "No — payment is typically split into milestones. Full terms are in the terms of service link below." },
    { q: "Can I request changes after it's built?", a: "Yes, within the scope we agree on. Anything outside the original brief is scoped and priced separately." },
    { q: "What if I don't have content or images ready?", a: "That's fine — tell me what you have, and we'll figure out what's needed together during the brief stage." },
];

export default function GetAWebsitePage() {
    return (
        <div className="lp-page gw-page">
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Noto+Serif:wght@400;500&family=Inter:wght@400;500;600&display=swap');

                .gw-page {
                    --gw-bg: #ffffff; --gw-bg-2: #f4f7fa; --gw-card: #ffffff; --gw-line: #dde3ea; --gw-line-2: #b9c4cf;
                    --gw-hover: #eef3f7;
                    --gw-ink: #0f1720; --gw-ink-2: #46505c; --gw-ink-3: #6b7682;
                    --gw-blue: #0a84c6; --gw-navy: #0a3d62; --gw-navy-2: #0d5183; --gw-on-blue: #04121c; --gw-sky: #8fd4f7;
                    --gw-head: 'Archivo', 'Inter', system-ui, sans-serif;
                    --gw-serif: 'Noto Serif', Georgia, serif;
                    --gw-sans: 'Inter', system-ui, sans-serif;
                }
                .lp-page.gw-page { background: var(--gw-bg); color: var(--gw-ink-2); font-family: var(--gw-sans); min-height: 100vh; }
                .gw-page *, .gw-page *::before, .gw-page *::after { box-sizing: border-box; }
                .gw-page .gw-wrap h1, .gw-page .gw-wrap h2, .gw-page .gw-wrap h3, .gw-page .gw-wrap p, .gw-page .gw-wrap ul { margin: 0; padding: 0; }
                .gw-wrap { max-width: 1240px; margin: 0 auto; padding: 0 28px; }
                .gw-section { padding-top: 96px; }

                /* Buttons */
                .gw-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-family: var(--gw-head); font-size: 13px; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; padding: 14px 22px; border: 1px solid var(--gw-line-2); border-radius: 6px; background: transparent; color: var(--gw-ink); cursor: pointer; text-decoration: none; transition: background 0.15s, border-color 0.15s; }
                .gw-btn:hover { background: var(--gw-hover); border-color: var(--gw-blue); }
                .gw-btn--solid { background: var(--gw-navy); border-color: var(--gw-navy); color: #fff; }
                .gw-btn--solid:hover { background: var(--gw-navy-2); border-color: var(--gw-navy-2); }
                .gw-btn--blue { background: var(--gw-blue); border-color: var(--gw-blue); color: var(--gw-on-blue); }
                .gw-btn--blue:hover { background: #fff; border-color: #fff; color: var(--gw-navy); }
                .gw-btn--block { width: 100%; }

                /* Floating WhatsApp */
                .gw-fab { position: fixed; right: 20px; bottom: 20px; z-index: 900; width: 54px; height: 54px; border-radius: 50%; background: var(--gw-navy); color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 24px rgba(10,61,98,0.35); text-decoration: none; transition: background 0.15s, transform 0.15s; }
                .gw-fab:hover { background: var(--gw-blue); transform: translateY(-2px); }

                /* Section heads */
                .gw-kicker { font-family: var(--gw-head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gw-blue); margin-bottom: 10px; }
                .gw-h2 { font-family: var(--gw-head); font-weight: 800; font-size: clamp(28px, 4vw, 40px); line-height: 1.1; letter-spacing: -0.01em; color: var(--gw-ink); text-transform: uppercase; }
                .gw-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding-bottom: 22px; border-bottom: 1px solid var(--gw-line); margin-bottom: 32px; }
                .gw-head__note { font-family: var(--gw-serif); font-size: 15px; line-height: 1.7; color: var(--gw-ink-2); max-width: 380px; }

                /* Hero */
                .gw-hero { padding-top: 80px; text-align: center; }
                @media (max-width: 880px) { .gw-hero { padding-top: 48px; } }
                .gw-hero .gw-kicker { display: inline-block; background: var(--gw-navy); color: var(--gw-sky); padding: 5px 12px; border-radius: 4px; margin-bottom: 22px; }
                .gw-title { font-family: var(--gw-head); font-weight: 800; font-size: clamp(42px, 8vw, 96px); line-height: 0.98; letter-spacing: -0.03em; color: var(--gw-ink); }
                .gw-title span { color: var(--gw-blue); }
                .gw-dek { margin: 26px auto 0; max-width: 680px; font-family: var(--gw-serif); font-size: clamp(16px, 1.7vw, 19px); line-height: 1.8; color: var(--gw-ink-2); }
                .gw-dek strong { font-weight: 500; color: var(--gw-ink); }
                .gw-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 32px; }

                .gw-stats { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 56px; background: var(--gw-navy); border-radius: 10px; overflow: hidden; text-align: left; }
                @media (max-width: 700px) { .gw-stats { grid-template-columns: 1fr 1fr; } }
                .gw-stat { padding: 28px 24px; border-right: 1px solid rgba(255,255,255,0.15); }
                .gw-stat:last-child { border-right: none; }
                @media (max-width: 700px) { .gw-stat:nth-child(2) { border-right: none; } .gw-stat:nth-child(-n+2) { border-bottom: 1px solid rgba(255,255,255,0.15); } }
                .gw-stat__num { font-family: var(--gw-head); font-weight: 800; font-size: 44px; line-height: 1; color: #fff; }
                .gw-stat__label { margin-top: 8px; font-family: var(--gw-head); font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gw-sky); }

                /* Price cards */
                .gw-grid2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 22px; }
                @media (max-width: 800px) { .gw-grid2 { grid-template-columns: 1fr; } }
                .gw-price { background: var(--gw-card); border: 1px solid var(--gw-line); border-radius: 10px; overflow: hidden; display: flex; flex-direction: column; transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s; }
                .gw-price:hover { border-color: var(--gw-blue); transform: translateY(-3px); box-shadow: 0 10px 24px rgba(15,23,32,0.08); }
                .gw-price__media { position: relative; height: 200px; background: var(--gw-bg-2); border-bottom: 4px solid var(--gw-blue); }
                .gw-img { width: 100%; height: 100%; object-fit: cover; display: block; }
                .gw-price__icon { position: absolute; left: 16px; top: 16px; width: 40px; height: 40px; border-radius: 8px; background: var(--gw-navy); color: var(--gw-sky); display: flex; align-items: center; justify-content: center; }
                .gw-price__tag { position: absolute; right: 16px; top: 16px; font-family: var(--gw-head); font-size: 10.5px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gw-on-blue); background: var(--gw-blue); padding: 5px 10px; border-radius: 4px; }
                .gw-price__body { padding: 26px; display: flex; flex-direction: column; gap: 14px; flex: 1; }
                .gw-price__name { font-family: var(--gw-head); font-weight: 700; font-size: 26px; line-height: 1.15; color: var(--gw-ink); }
                .gw-text { font-family: var(--gw-serif); font-size: 14.5px; line-height: 1.75; color: var(--gw-ink-2); }
                .gw-price__amount { display: flex; align-items: baseline; gap: 10px; }
                .gw-price__amount strong { font-family: var(--gw-head); font-weight: 800; font-size: 32px; letter-spacing: -0.01em; color: var(--gw-ink); }
                .gw-price__amount span { font-family: var(--gw-head); font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gw-blue); }
                .gw-list { list-style: none; padding: 16px 0 0; border-top: 1px solid var(--gw-line); display: flex; flex-direction: column; gap: 10px; flex: 1; }
                .gw-list li { display: flex; gap: 10px; align-items: flex-start; font-family: var(--gw-serif); font-size: 14px; line-height: 1.6; color: var(--gw-ink-2); }
                .gw-list svg { color: #fff; background: var(--gw-blue); border-radius: 50%; padding: 3px; width: 18px; height: 18px; flex-shrink: 0; margin-top: 3px; }

                /* Portfolio */
                .gw-grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
                @media (max-width: 900px) { .gw-grid3 { grid-template-columns: 1fr 1fr; } }
                @media (max-width: 560px) { .gw-grid3 { grid-template-columns: 1fr; } }
                .gw-proj { display: block; text-decoration: none; background: var(--gw-card); border: 1px solid var(--gw-line); border-radius: 10px; overflow: hidden; transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s; }
                .gw-proj:hover { border-color: var(--gw-blue); transform: translateY(-3px); box-shadow: 0 10px 24px rgba(15,23,32,0.08); }
                .gw-proj__img { height: 180px; background: var(--gw-bg-2); overflow: hidden; }
                .gw-proj__img .gw-img { transition: transform 0.4s; }
                .gw-proj:hover .gw-proj__img .gw-img { transform: scale(1.05); }
                .gw-proj__body { padding: 18px 20px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
                .gw-proj__name { font-family: var(--gw-head); font-weight: 700; font-size: 19px; color: var(--gw-ink); }
                .gw-proj:hover .gw-proj__name { color: var(--gw-blue); }
                .gw-proj__tag { font-family: var(--gw-head); font-size: 11px; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gw-ink-3); margin-top: 3px; }
                .gw-proj__body svg { color: var(--gw-blue); flex-shrink: 0; }

                /* Guarantees */
                .gw-grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
                @media (max-width: 960px) { .gw-grid4 { grid-template-columns: 1fr 1fr; } }
                @media (max-width: 560px) { .gw-grid4 { grid-template-columns: 1fr; } }
                .gw-card { background: var(--gw-card); border: 1px solid var(--gw-line); border-radius: 8px; padding: 22px; }
                .gw-card__icon { width: 40px; height: 40px; border-radius: 8px; background: var(--gw-navy); color: var(--gw-sky); display: flex; align-items: center; justify-content: center; margin-bottom: 14px; }
                .gw-card__title { font-family: var(--gw-head); font-weight: 700; font-size: 18px; line-height: 1.25; color: var(--gw-ink); margin-bottom: 8px; }

                /* Steps */
                .gw-steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
                @media (max-width: 800px) { .gw-steps { grid-template-columns: 1fr; } }
                .gw-step { border-top: 1px solid var(--gw-line); padding-top: 18px; }
                .gw-step__n { font-family: var(--gw-head); font-size: 12px; font-weight: 700; letter-spacing: 0.08em; background: var(--gw-navy); color: #fff; display: inline-block; padding: 4px 11px; border-radius: 4px; margin-bottom: 14px; }
                .gw-link { color: var(--gw-blue); font-weight: 500; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; }

                /* FAQ */
                .gw-faqs { border-top: 1px solid var(--gw-line); }
                .gw-faq { border-bottom: 1px solid var(--gw-line); }
                .gw-faq summary { list-style: none; cursor: pointer; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 20px 0; font-family: var(--gw-head); font-weight: 600; font-size: 19px; line-height: 1.3; color: var(--gw-ink); }
                .gw-faq summary::-webkit-details-marker { display: none; }
                .gw-faq summary:hover { color: var(--gw-blue); }
                .gw-faq summary::after { content: '+'; font-size: 22px; font-weight: 500; flex-shrink: 0; width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--gw-line-2); border-radius: 6px; color: var(--gw-ink); }
                .gw-faq[open] summary::after { content: '–'; background: var(--gw-navy); border-color: var(--gw-navy); color: #fff; }
                .gw-faq p { padding: 0 48px 22px 0; font-family: var(--gw-serif); font-size: 15.5px; line-height: 1.85; color: var(--gw-ink-2); max-width: 720px; }

                /* CTA */
                .gw-cta { background: var(--gw-navy); border-radius: 10px; padding: 64px 52px; text-align: center; margin-bottom: 96px; }
                @media (max-width: 800px) { .gw-cta { padding: 40px 22px; } }
                .gw-cta__kicker { font-family: var(--gw-head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gw-sky); margin-bottom: 12px; }
                .gw-cta__title { font-family: var(--gw-head); font-weight: 800; font-size: clamp(30px, 4.6vw, 52px); line-height: 1.05; color: #fff; text-transform: uppercase; }
                .gw-cta__sub { margin: 16px auto 0; max-width: 520px; font-family: var(--gw-serif); font-size: 16px; line-height: 1.8; color: #cfe3f1; }
                .gw-cta__lines { margin-top: 22px; display: flex; flex-direction: column; gap: 6px; font-family: var(--gw-head); font-size: 14px; color: #e3f0f9; }
                .gw-cta__lines strong { color: #fff; font-weight: 700; }
                .gw-cta .gw-actions { margin-top: 28px; }
                .gw-cta .gw-btn { border-color: rgba(255,255,255,0.5); color: #fff; }
                .gw-cta .gw-btn:hover { background: rgba(255,255,255,0.12); border-color: #fff; }
                .gw-cta .gw-btn--blue { background: var(--gw-blue); border-color: var(--gw-blue); color: var(--gw-on-blue); }
                .gw-cta .gw-btn--blue:hover { background: #fff; border-color: #fff; color: var(--gw-navy); }

                @media (max-width: 640px) {
                    .gw-wrap { padding-left: 18px; padding-right: 18px; }
                    .gw-section { padding-top: 72px; }
                    .gw-actions .gw-btn { flex: 1 1 100%; }
                }
                .gw-page :focus-visible { outline: 2px solid var(--gw-blue); outline-offset: 2px; }
                @media (prefers-reduced-motion: reduce) { .gw-page * { transition: none !important; } }
            `}</style>

            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

            {/* Floating WhatsApp button */}
            <a href={WA_HELLO} target="_blank" rel="noopener noreferrer" className="gw-fab" aria-label="Chat on WhatsApp">
                <MessageCircle size={24} />
            </a>

            <main>
                {/* Hero */}
                <section className="gw-wrap gw-hero">
                    <span className="gw-kicker">Someone sent you this page</span>
                    <h1 className="gw-title">
                        You need a website.<br /><span>Here&apos;s what it costs.</span>
                    </h1>
                    <p className="gw-dek">
                        Whether it&apos;s for a business, a church, a school, or your own name — I build it, host it,
                        and hand it over working. Prices below are starting points and{" "}
                        <strong>fully negotiable</strong> once I know your scope.
                    </p>
                    <div className="gw-actions">
                        <a href={WA_HELLO} target="_blank" rel="noopener noreferrer" className="gw-btn gw-btn--solid">
                            <MessageCircle size={14} /> Chat on WhatsApp
                        </a>
                        <a href="#prices" className="gw-btn">See starting prices</a>
                    </div>

                    <div className="gw-stats">
                        {STATS.map((s) => (
                            <div key={s.label} className="gw-stat">
                                <div className="gw-stat__num">{s.value}</div>
                                <div className="gw-stat__label">{s.label}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Prices */}
                <section id="prices" className="gw-wrap gw-section">
                    <div className="gw-head">
                        <div>
                            <div className="gw-kicker">Pricing</div>
                            <h2 className="gw-h2">Pick what fits you</h2>
                        </div>
                        <p className="gw-head__note">
                            Starting prices only. Final cost depends on pages, features and timeline, and we agree it together.
                        </p>
                    </div>

                    <div className="gw-grid2">
                        {AUDIENCES.map((a) => (
                            <article key={a.name} className="gw-price">
                                <div className="gw-price__media">
                                    <ImageWithFallback src={a.image} alt={`${a.name} example`} className="gw-img" />
                                    <span className="gw-price__icon">{a.icon}</span>
                                    <span className="gw-price__tag">{a.tag}</span>
                                </div>
                                <div className="gw-price__body">
                                    <h3 className="gw-price__name">{a.name}</h3>
                                    <p className="gw-text">{a.blurb}</p>
                                    <div className="gw-price__amount">
                                        <strong>{a.price}</strong>
                                        <span>negotiable</span>
                                    </div>
                                    <ul className="gw-list">
                                        {a.features.map((f) => <li key={f}><Check size={12} /> {f}</li>)}
                                    </ul>
                                    <a
                                        href={`${WA_BASE}?text=Hi%2C%20I%27m%20interested%20in%20a%20${encodeURIComponent(a.name)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="gw-btn gw-btn--block"
                                    >
                                        Talk price for this <ArrowRight size={13} />
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* Services (nav hidden because this page already has one) */}
                <div className="gw-section">
                    <ServicesSection mode="home" showNav={false} />
                </div>

                {/* Portfolio */}
                <section id="portfolio" className="gw-wrap gw-section">
                    <div className="gw-head">
                        <div>
                            <div className="gw-kicker">Work</div>
                            <h2 className="gw-h2">Recent work</h2>
                        </div>
                        <p className="gw-head__note">A few things I&apos;ve built and shipped.</p>
                    </div>
                    <div className="gw-grid3">
                        {PORTFOLIO.map((p) => (
                            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="gw-proj">
                                <div className="gw-proj__img">
                                    <ImageWithFallback src={p.image} alt={p.name} className="gw-img" />
                                </div>
                                <div className="gw-proj__body">
                                    <div>
                                        <h3 className="gw-proj__name">{p.name}</h3>
                                        <p className="gw-proj__tag">{p.tag}</p>
                                    </div>
                                    <ArrowUpRight size={18} />
                                </div>
                            </a>
                        ))}
                    </div>
                </section>

                {/* Guarantees */}
                <section className="gw-wrap gw-section">
                    <div className="gw-grid4">
                        {GUARANTEES.map((g) => (
                            <div key={g.title} className="gw-card">
                                <span className="gw-card__icon">{g.icon}</span>
                                <h3 className="gw-card__title">{g.title}</h3>
                                <p className="gw-text">{g.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* How pricing works */}
                <section className="gw-wrap gw-section">
                    <div className="gw-head">
                        <div>
                            <div className="gw-kicker">Process</div>
                            <h2 className="gw-h2">How pricing works</h2>
                        </div>
                    </div>
                    <div className="gw-steps">
                        <div className="gw-step">
                            <span className="gw-step__n">01</span>
                            <h3 className="gw-card__title">Tell me what you need</h3>
                            <p className="gw-text">Message me on WhatsApp with your category and what the site needs to do.</p>
                        </div>
                        <div className="gw-step">
                            <span className="gw-step__n">02</span>
                            <h3 className="gw-card__title">We agree on a fair price</h3>
                            <p className="gw-text">The prices above are starting points. We adjust together based on real scope and your budget.</p>
                        </div>
                        <div className="gw-step">
                            <span className="gw-step__n">03</span>
                            <h3 className="gw-card__title">Review terms, then start</h3>
                            <p className="gw-text">
                                Before any work begins, please read my{" "}
                                <Link href="/terms" className="gw-link">terms of service</Link>.
                            </p>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section id="faq" className="gw-wrap gw-section">
                    <div className="gw-head">
                        <div>
                            <div className="gw-kicker">Questions</div>
                            <h2 className="gw-h2">Common questions</h2>
                        </div>
                    </div>
                    <div className="gw-faqs">
                        {FAQS.map((f) => (
                            <details key={f.q} className="gw-faq">
                                <summary>{f.q}</summary>
                                <p>{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                {/* Final CTA */}
                <section className="gw-wrap gw-section">
                    <div className="gw-cta">
                        <p className="gw-cta__kicker">No pressure</p>
                        <h2 className="gw-cta__title">Ready to talk?</h2>
                        <p className="gw-cta__sub">
                            No fixed number. Send a message and let&apos;s find a price that works for both of us.
                        </p>
                        <p className="gw-cta__lines">
                            <span>Call/WhatsApp: <strong>+234-814-299-5114</strong></span>
                            <span>Email: <strong>browncemmanuel@gmail.com</strong></span>
                        </p>
                        <div className="gw-actions">
                            <a href={WA_HELLO} target="_blank" rel="noopener noreferrer" className="gw-btn gw-btn--blue">Start the conversation</a>
                            <Link href="/terms" className="gw-btn">Read terms</Link>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}