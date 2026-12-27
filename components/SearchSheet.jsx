"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, ArrowUpRight, CornerDownLeft } from "lucide-react";
import { sortedArticles } from "@/app/data/article";
import { CATEGORY_LABELS, getCategoryKey } from "@/lib/blogCategories";

/* ── Helpers ──────────────────────────────────────────── */

const articleHref = (a) => `/blog/${a.slug}`;

const categoryLabel = (key) => CATEGORY_LABELS[key] || key || "";

const fmtDate = (d) => {
  if (!d) return "";
  const date = new Date(d);
  if (isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Marks every searched word inside a title
function Highlight({ text, words }) {
  if (!words.length) return text;
  const parts = text.split(new RegExp(`(${words.map(escapeRegExp).join("|")})`, "gi"));
  // split() with a capture group puts the matches at the odd positions
  return parts.map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part));
}

/* ── Component ────────────────────────────────────────── */

export default function SearchSheet({ open, onClose }) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [show, setShow] = useState(false);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  // Only topics that have at least one article
  const topics = useMemo(
    () => [...new Set(sortedArticles.map(getCategoryKey))].filter((k) => CATEGORY_LABELS[k]),
    [],
  );

  const words = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query]);

  // Every word must appear (in any order). Title matches rank first.
  const matches = useMemo(() => {
    const pool =
      topic === "all" ? sortedArticles : sortedArticles.filter((a) => getCategoryKey(a) === topic);
    if (!words.length) return pool;
    return pool
      .map((a) => {
        const title = (a.title || "").toLowerCase();
        const rest = [
          a.description,
          a.excerpt,
          a.preview,
          categoryLabel(getCategoryKey(a)),
          a.slug.replace(/-/g, " "),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        const found = words.every((w) => title.includes(w) || rest.includes(w));
        const score = words.filter((w) => title.includes(w)).length;
        return { a, found, score };
      })
      .filter((r) => r.found)
      .sort((x, y) => y.score - x.score)
      .map((r) => r.a);
  }, [words, topic]);

  const results = matches.slice(0, words.length || topic !== "all" ? 12 : 6);

  useEffect(() => setActive(0), [query, topic]);

  // Keep the selected result in view
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
  }, [active]);

  // Fade in; on close fade out, then unmount and reset
  useEffect(() => {
    if (open) {
      setMounted(true);
      const raf = requestAnimationFrame(() => setShow(true));
      const focus = setTimeout(() => inputRef.current?.focus(), 200);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(focus);
      };
    }
    setShow(false);
    const t = setTimeout(() => {
      setMounted(false);
      setQuery("");
      setTopic("all");
    }, 220);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Arrow keys move through results, Enter opens the selected one
  const onInputKey = (e) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      onClose();
      router.push(articleHref(results[active]));
    }
  };

  if (!mounted) return null;

  const searching = words.length > 0;
  const heading = searching
    ? `${matches.length} result${matches.length === 1 ? "" : "s"}`
    : topic === "all"
      ? "Recent articles"
      : categoryLabel(topic);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Noto+Serif:wght@400;500&family=Inter:wght@400;500;600&display=swap');

        .ss-root {
          --line: #dde3ea; --line-2: #b9c4cf; --hover: #eef3f7; --bg-2: #f4f7fa; --tint: #e6f4fc;
          --ink: #0f1720; --ink-2: #46505c; --ink-3: #6b7682;
          --blue: #0a84c6; --navy: #0a3d62; --sky: #8fd4f7;
          --head: 'Archivo', 'Inter', system-ui, sans-serif;
          --serif: 'Noto Serif', Georgia, serif;
          position: fixed; inset: 0; z-index: 10000; display: flex; flex-direction: column;
          background: #fff; font-family: 'Inter', system-ui, sans-serif;
          opacity: 0; transform: translateY(-12px); transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .ss-root--show { opacity: 1; transform: translateY(0); }
        .ss-root *, .ss-root *::before, .ss-root *::after { box-sizing: border-box; }
        .ss-wrap { width: 100%; max-width: 860px; margin: 0 auto; padding: 0 18px; }

        /* Navy header with the search line */
        .ss-head { background: var(--navy); padding: 16px 0 24px; flex-shrink: 0; }
        .ss-headrow { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
        .ss-title { font-family: var(--head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sky); }
        .ss-close { width: 40px; height: 40px; border: 1px solid rgba(255,255,255,0.4); border-radius: 6px; background: transparent; color: #fff; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
        .ss-close:hover { background: rgba(255,255,255,0.12); border-color: #fff; }
        .ss-field { display: flex; align-items: center; gap: 12px; border-bottom: 2px solid rgba(255,255,255,0.35); padding-bottom: 10px; color: var(--sky); }
        .ss-field:focus-within { border-bottom-color: var(--sky); }
        .ss-root .ss-input { flex: 1; min-width: 0; border: none; outline: none; box-shadow: none; background: transparent; padding: 0; font-family: var(--head); font-weight: 700; font-size: clamp(22px, 4.5vw, 34px); color: #fff; }
        .ss-input::placeholder { color: rgba(255,255,255,0.5); }
        .ss-input::-webkit-search-cancel-button { display: none; }
        .ss-clear { background: none; border: none; cursor: pointer; color: #fff; display: inline-flex; padding: 4px; }

        /* Topic filters */
        .ss-topics { flex-shrink: 0; border-bottom: 1px solid var(--line); background: var(--bg-2); }
        .ss-topics .ss-wrap { display: flex; gap: 8px; overflow-x: auto; padding-top: 12px; padding-bottom: 12px; scrollbar-width: none; }
        .ss-chip { flex-shrink: 0; font-family: var(--head); font-size: 12px; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; padding: 9px 14px; border: 1px solid var(--line-2); border-radius: 999px; background: #fff; color: var(--ink-2); cursor: pointer; }
        .ss-chip:hover { border-color: var(--blue); }
        .ss-chip.is-on { background: var(--blue); border-color: var(--blue); color: #fff; }

        /* Results */
        .ss-body { flex: 1; overflow-y: auto; padding: 18px 0 32px; }
        .ss-label { font-family: var(--head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--blue); margin-bottom: 12px; }
        .ss-root .ss-item { display: flex; align-items: center; gap: 14px; padding: 12px; margin-bottom: 8px; border: 1px solid var(--line); border-radius: 8px; text-decoration: none; color: var(--ink); }
        .ss-root .ss-item[data-active="true"] { border-color: var(--blue); background: var(--tint); }
        .ss-thumb { width: 76px; height: 64px; flex-shrink: 0; border-radius: 6px; overflow: hidden; background: var(--hover); }
        .ss-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .ss-text { flex: 1; min-width: 0; }
        .ss-meta { display: block; font-family: var(--head); font-size: 10.5px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-3); margin-bottom: 4px; }
        .ss-meta b { color: var(--blue); }
        .ss-name { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-family: var(--head); font-weight: 600; font-size: 16.5px; line-height: 1.3; }
        .ss-name mark { background: #ffe8a3; color: inherit; border-radius: 2px; }
        .ss-go { flex-shrink: 0; color: var(--blue); }
        .ss-empty { padding: 36px 0; text-align: center; font-family: var(--serif); font-size: 15px; line-height: 1.7; color: var(--ink-3); }
        .ss-foot { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-top: 18px; }
        .ss-hint { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: var(--ink-3); }
        .ss-root .ss-all { display: inline-flex; align-items: center; gap: 8px; padding: 12px 18px; border-radius: 6px; background: var(--navy); color: #fff; font-family: var(--head); font-size: 12px; font-weight: 600; text-transform: uppercase; text-decoration: none; }
        .ss-root :focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
        .ss-root .ss-input:focus-visible { outline: none; }
        @media (hover: none) { .ss-hint { visibility: hidden; } }
        @media (prefers-reduced-motion: reduce) { .ss-root { transition: none; } }
      `}</style>

      <div
        className={`ss-root${show ? " ss-root--show" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Search articles"
      >
        <div className="ss-head">
          <div className="ss-wrap">
            <div className="ss-headrow">
              <span className="ss-title">Search the blog</span>
              <button type="button" className="ss-close" aria-label="Close search" onClick={onClose}>
                <X size={20} />
              </button>
            </div>
            <div className="ss-field">
              <Search size={24} />
              <input
                ref={inputRef}
                className="ss-input"
                type="search"
                aria-label="Search articles"
                placeholder="Type a word or two"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                autoComplete="off"
                enterKeyHint="search"
              />
              {query && (
                <button
                  type="button"
                  className="ss-clear"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                >
                  <X size={18} />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="ss-topics">
          <div className="ss-wrap">
            {["all", ...topics].map((key) => (
              <button
                key={key}
                type="button"
                className={`ss-chip${topic === key ? " is-on" : ""}`}
                aria-pressed={topic === key}
                onClick={() => setTopic(key)}
              >
                {key === "all" ? "All" : categoryLabel(key)}
              </button>
            ))}
          </div>
        </div>

        <div className="ss-body" ref={listRef}>
          <div className="ss-wrap">
            <div className="ss-label" aria-live="polite">{heading}</div>

            {results.length === 0 ? (
              <p className="ss-empty">
                No articles match &ldquo;{query.trim()}&rdquo;. Try fewer words or another topic.
              </p>
            ) : (
              results.map((a, i) => (
                <Link
                  key={a.slug}
                  href={articleHref(a)}
                  className="ss-item"
                  data-active={i === active}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={onClose}
                >
                  <span className="ss-thumb">
                    {a.image && (
                      <img src={a.image} alt="" loading="lazy" onError={(e) => (e.target.style.display = "none")} />
                    )}
                  </span>
                  <span className="ss-text">
                    <span className="ss-meta">
                      <b>{categoryLabel(getCategoryKey(a))}</b>
                      {fmtDate(a.datePublished) && ` · ${fmtDate(a.datePublished)}`}
                    </span>
                    <span className="ss-name">
                      <Highlight text={a.title} words={words} />
                    </span>
                  </span>
                  <ArrowUpRight size={18} className="ss-go" />
                </Link>
              ))
            )}

            <div className="ss-foot">
              <span className="ss-hint">
                Use the arrow keys, then press <CornerDownLeft size={13} /> Enter
              </span>
              <Link href="/blog" className="ss-all" onClick={onClose}>
                View all blogs <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}