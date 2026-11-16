"use client";

import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Cpu,
    Network,
    Globe,
    Layers,
    Server,
} from "lucide-react";

const jobOptions = [
    {
        id: "UTIL_NODE_01",
        title: "JobCopilot (Auto Apply)",
        description: "Automated routing engine designed to cross-reference and batch-submit application data packets to hundreds of target endpoints seamlessly.",
        icon: Network,
        href: "https://jobcopilot.com/?linkId=lp_494205&sourceId=brown-oziomachi&tenantId=jobcopilot",
        type: "DATA_PIPELINE",
    },
    {
        id: "UTIL_NODE_02",
        title: "FinalRound AI",
        description: "Advanced simulation runtime tailored to optimize and prepare developer profiles for rigorous systemic tech interviews and screening blocks.",
        icon: Cpu,
        href: "https://www.finalroundai.com/?via=browncode",
        type: "AI_ENGINE",
    },
    {
        id: "UTIL_NODE_03",
        title: "HostAfrica Domain Engine",
        description: "Global registry allocation system. Provision and resolve high-performance top-level domain nodes for system backbones.",
        icon: Globe,
        href: "https://my.hostafrica.com/aff.php?aff=2657",
        type: "DNS_PROVISION",
    },
    {
        id: "UTIL_NODE_04",
        title: "eSkilled AI Creator",
        description: "Automated content block model built to orchestrate, sequence, and output full digital educational course architectures.",
        icon: Layers,
        href: "https://aicoursecreator.eskilled.io/?fpr=brown99",
        type: "LOGIC_SYNTH",
    },
    {
        id: "UTIL_NODE_05",
        title: "Swagbucks Knowledge Base",
        description: "Distributed manual verification engine where system operators execute micro-tasks and validation scripts for reward payloads.",
        icon: Server,
        href: "https://www.swagbucks.com/p/register?rb=202240461&rp=1",
        type: "COMPUTE_TRACK",
    },
];

const UtilCard = ({ job, index }) => {
    const Icon = job.icon;
    return (
        <a
            href={job.href}
            target="_blank"
            rel="noopener noreferrer"
            className="util-card"
            style={{ animationDelay: `${index * 40}ms` }}
        >
            <div className="util-card__meta">
                <span className="util-card__id">{job.id}</span>
                <span className="util-tag">{job.type}</span>
            </div>
            <div className="util-card__title-row">
                <div className="util-card__icon">
                    <Icon size={16} />
                </div>
                <h3 className="util-card__title">{job.title}</h3>
            </div>
            <p className="util-card__desc">{job.description}</p>
            <div className="util-card__cta">
                Redirect to target <ArrowUpRight size={12} />
            </div>
        </a>
    );
};

export default function JobsClient() {
    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Noto+Serif:wght@400;500&family=Inter:wght@400;500;600&display=swap');

                .jp-page {
                    --bg: #ffffff; --bg-2: #f4f7fa; --line: #dde3ea; --line-2: #b9c4cf; --hover: #eef3f7;
                    --ink: #0f1720; --ink-2: #46505c; --ink-3: #6b7682;
                    --blue: #0a84c6; --navy: #0a3d62; --navy-2: #0d5183; --on-blue: #04121c; --sky: #8fd4f7;
                    --head: 'Archivo', 'Inter', system-ui, sans-serif;
                    --serif: 'Noto Serif', Georgia, serif;
                    --sans: 'Inter', system-ui, sans-serif;
                    background: var(--bg); color: var(--ink-2); font-family: var(--sans); min-height: 100vh;
                }
                .jp-page *, .jp-page *::before, .jp-page *::after { box-sizing: border-box; }
                .jp-page h1, .jp-page h2, .jp-page h3, .jp-page p { margin: 0; padding: 0; }
                :where(.jp-page a) { color: inherit; text-decoration: none; }
                .jp-wrap { max-width: 1240px; margin: 0 auto; padding: 0 28px; }

                /* Buttons */
                .jp-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; font-family: var(--head); font-size: 13px; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; padding: 14px 22px; border: 1px solid var(--line-2); border-radius: 6px; background: transparent; color: var(--ink); cursor: pointer; transition: background 0.15s, border-color 0.15s; }
                .jp-btn:hover { background: var(--hover); border-color: var(--blue); }
                .jp-btn--solid { background: var(--navy); border-color: var(--navy); color: #fff; }
                .jp-btn--solid:hover { background: var(--navy-2); border-color: var(--navy-2); }
                .jp-btn--sm { padding: 10px 15px; font-size: 12px; }

                /* Masthead */
                .jp-masthead { padding-top: 72px; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
                @media (max-width: 700px) { .jp-masthead { padding-top: 40px; } }
                .jp-kicker { font-family: var(--head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); margin-bottom: 10px; }
                .jp-kicker b { font-weight: 700; }
                .jp-masthead__title { font-family: var(--head); font-weight: 800; font-size: clamp(42px, 8vw, 96px); line-height: 0.98; letter-spacing: -0.03em; color: var(--ink); }
                .jp-masthead__title span { color: var(--blue); }
                .jp-masthead__desc { font-family: var(--serif); font-size: 16px; line-height: 1.8; color: var(--ink-2); max-width: 380px; }

                /* Section head */
                .jp-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding-bottom: 22px; border-bottom: 1px solid var(--line); margin: 72px 0 32px; }
                .jp-h2 { font-family: var(--head); font-weight: 800; font-size: clamp(28px, 4vw, 40px); line-height: 1.1; letter-spacing: -0.01em; color: var(--ink); text-transform: uppercase; }
                .jp-head__note { font-family: var(--serif); font-size: 15px; line-height: 1.7; color: var(--ink-2); max-width: 380px; }

                /* Grid + card */
                .util-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-bottom: 72px; }
                @media (max-width: 960px) { .util-grid { grid-template-columns: 1fr 1fr; } }
                @media (max-width: 600px) { .util-grid { grid-template-columns: 1fr; } }

                .util-card {
                    display: flex; flex-direction: column; gap: 12px; padding: 20px;
                    background: #fff; border: 1px solid var(--line); border-radius: 8px;
                    transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
                    animation: jpFadeUp 0.4s ease-out both;
                }
                .util-card:hover { border-color: var(--blue); box-shadow: 0 10px 24px rgba(15,23,32,0.08); transform: translateY(-3px); }
                @keyframes jpFadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

                .util-card__meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-bottom: 12px; border-bottom: 1px solid var(--line); }
                .util-card__id { font-family: var(--head); font-size: 10.5px; font-weight: 600; letter-spacing: 0.1em; color: var(--ink-3); }
                .util-tag { font-family: var(--head); font-size: 10px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; background: var(--navy); color: var(--sky); padding: 3px 8px; border-radius: 4px; }

                .util-card__title-row { display: flex; align-items: center; gap: 12px; }
                .util-card__icon { flex-shrink: 0; width: 38px; height: 38px; display: flex; align-items: center; justify-content: center; background: var(--navy); color: var(--sky); border-radius: 8px; }
                .util-card__title { font-family: var(--head); font-weight: 700; font-size: 18px; line-height: 1.25; color: var(--ink); }
                .util-card:hover .util-card__title { color: var(--blue); }
                .util-card__desc { font-family: var(--serif); font-size: 13.5px; color: var(--ink-2); line-height: 1.75; flex: 1; }

                .util-card__cta { display: inline-flex; align-items: center; gap: 6px; font-family: var(--head); font-size: 12px; letter-spacing: 0.04em; text-transform: uppercase; font-weight: 600; color: var(--blue); }
                .util-card:hover .util-card__cta { text-decoration: underline; text-underline-offset: 3px; }

                /* Footer */
                .jp-footer { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 32px 0 72px; border-top: 1px solid var(--line); }
                .jp-footer__info { font-family: var(--head); font-size: 12px; font-weight: 500; color: var(--ink-3); }
                .jp-footer__actions { display: flex; gap: 10px; flex-wrap: wrap; }

                @media (max-width: 640px) { .jp-wrap { padding-left: 18px; padding-right: 18px; } .jp-head { margin-top: 56px; } }
                .jp-page :focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
                @media (prefers-reduced-motion: reduce) { .jp-page * { transition: none !important; animation: none !important; } }
            `}</style>

            <div className="jp-page">

                <main className="jp-wrap">
                    <header className="jp-masthead">
                        <div>
                            <div className="jp-kicker"><b>Utilities</b></div>
                            <h1 className="jp-masthead__title">
                                Career &amp;<br /><span>Pipeline Gateways</span>
                            </h1>
                        </div>
                        <p className="jp-masthead__desc">
                            Direct connections to external automation layers, career enhancement toolsets, and development resource instances.
                        </p>
                    </header>

                    <div className="jp-head">
                        <div>
                            <div className="jp-kicker">Tools</div>
                            <h2 className="jp-h2">External interfaces</h2>
                        </div>
                        <p className="jp-head__note">Tools I use and recommend. Some links are affiliate links.</p>
                    </div>

                    <div className="util-grid">
                        {jobOptions.map((job, i) => (
                            <UtilCard key={job.id} job={job} index={i} />
                        ))}
                    </div>

                    <footer className="jp-footer">
                        <span className="jp-footer__info">brown.dev — utilities &amp; tools</span>
                        <div className="jp-footer__actions">
                            <Link href="/bc/contact" className="jp-btn jp-btn--solid jp-btn--sm">
                                Get in touch
                            </Link>
                            <Link href="/portfolio" className="jp-btn jp-btn--sm">
                                <ArrowLeft size={13} /> Portfolio
                            </Link>
                        </div>
                    </footer>
                </main>
            </div>
        </>
    );
}