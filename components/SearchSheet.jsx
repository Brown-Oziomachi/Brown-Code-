"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { Search, X, ArrowUpRight } from "lucide-react";
import { sortedArticles } from "@/app/data/article";
import { CATEGORIES } from "@/lib/blogCategories";

/* ── Helpers ──────────────────────────────────────────── */

// URL of a single article
const articleHref = (a) => `/blog/${a.slug}`;

const categoryLabel = (key) =>
  CATEGORIES.find((c) => c.key === key)?.label || key || "";

const fmtDate = (d) => {
  if (!d) return "";
  const date = new Date(d);
  if (isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

/* ── Component ────────────────────────────────────────── */

export default function SearchSheet({ open, onClose }) {
  const [mounted, setMounted] = useState(false); // in the DOM
  const [show, setShow] = useState(false); // slid up
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  // Already newest first
  const sorted = sortedArticles;

  const q = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!q) return sorted.slice(0, 3);
    return sorted
      .filter((a) =>
        [
          a.title,
          a.description,
          a.excerpt,
          a.preview,
          categoryLabel(a.category),
          a.slug.replace(/-/g, " "),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 6);
  }, [q, sorted]);

  // Mount, then slide up. On close: slide down, then unmount.
  useEffect(() => {
    if (open) {
      setMounted(true);
      const raf = requestAnimationFrame(() => setShow(true));
      const focus = setTimeout(() => inputRef.current?.focus(), 280);
      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(focus);
      };
    }
    setShow(false);
    const t = setTimeout(() => {
      setMounted(false);
      setQuery("");
    }, 260);
    return () => clearTimeout(t);
  }, [open]);

  // Escape closes
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!mounted) return null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800&family=Noto+Serif:wght@400;500&family=Inter:wght@400;500;600&display=swap');

        .ss-overlay {
          position: fixed; inset: 0; z-index: 1100; background: rgba(10,61,98,0.45);
          opacity: 0; transition: opacity 0.25s ease;
        }
        .ss-overlay--show { opacity: 1; }
        .ss-sheet {
          --line: #dde3ea; --line-2: #b9c4cf; --hover: #eef3f7; --bg-2: #f4f7fa;
          --ink: #0f1720; --ink-2: #46505c; --ink-3: #6b7682;
          --blue: #0a84c6; --navy: #0a3d62; --navy-2: #0d5183;
          --head: 'Archivo', 'Inter', system-ui, sans-serif;
          --sans: 'Inter', system-ui, sans-serif;
          position: fixed; left: 0; right: 0; bottom: 0; z-index: 1101;
          max-width: 640px; margin: 0 auto; max-height: 85dvh;
          background: #fff; border: 1px solid var(--line); border-bottom: none;
          border-top: 4px solid var(--blue); border-radius: 12px 12px 0 0;
          box-shadow: 0 -8px 40px rgba(10,61,98,0.22);
          display: flex; flex-direction: column;
          transform: translateY(100%); transition: transform 0.28s cubic-bezier(0.16,1,0.3,1);
          font-family: var(--sans);
        }
        .ss-sheet--show { transform: translateY(0); }
        .ss-sheet *, .ss-sheet *::before, .ss-sheet *::after { box-sizing: border-box; }

        .ss-handle { width: 40px; height: 4px; background: var(--line-2); border-radius: 2px; margin: 10px auto 4px; flex-shrink: 0; }

        .ss-top { display: flex; align-items: center; gap: 10px; padding: 10px 16px 14px; flex-shrink: 0; }
        .ss-field {
          flex: 1; display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 14px;
          border: 1px solid var(--line-2); border-radius: 6px; background: #fff; color: var(--ink-3);
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .ss-field:hover { border-color: var(--ink-3); }
        .ss-field:focus-within { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(10,132,198,0.15); color: var(--blue); }
        .ss-input {
          flex: 1; min-width: 0; border: none; outline: none; background: transparent;
          font-family: var(--sans); font-size: 16px; color: var(--ink);
        }
        .ss-input::placeholder { color: #98a2ad; }
        .ss-clear { background: none; border: none; cursor: pointer; color: var(--ink-3); display: inline-flex; padding: 2px; }
        .ss-clear:hover { color: var(--ink); }
        .ss-close {
          width: 48px; height: 48px; flex-shrink: 0; border: 1px solid var(--navy); border-radius: 6px;
          background: var(--navy); color: #fff; cursor: pointer;
          display: inline-flex; align-items: center; justify-content: center;
          transition: background 0.15s, border-color 0.15s;
        }
        .ss-close:hover { background: var(--navy-2); border-color: var(--navy-2); }

        .ss-body { overflow-y: auto; padding: 0 16px 20px; }
        .ss-label {
          font-family: var(--head); font-size: 12px; font-weight: 700; letter-spacing: 0.14em;
          text-transform: uppercase; color: var(--blue); padding: 6px 0 12px;
          border-bottom: 1px solid var(--line);
        }
        .ss-item {
          display: block; text-decoration: none; padding: 16px 0; border-bottom: 1px solid var(--line);
          color: var(--ink);
        }
        .ss-item:last-of-type { border-bottom: none; }
        .ss-item__meta {
          display: flex; align-items: center; gap: 10px; margin-bottom: 7px;
          font-family: var(--head); font-size: 10.5px; letter-spacing: 0.12em; text-transform: uppercase;
        }
        .ss-item__tag { background: var(--navy); color: #8fd4f7; font-weight: 700; padding: 3px 8px; border-radius: 4px; }
        .ss-item__date { color: var(--ink-3); font-weight: 500; }
        .ss-item__title {
          display: flex; align-items: flex-start; justify-content: space-between; gap: 10px;
          font-family: var(--head); font-weight: 600; font-size: 18px; line-height: 1.3; color: var(--ink);
        }
        .ss-item__title svg { flex-shrink: 0; margin-top: 3px; color: var(--blue); }
        .ss-item:hover .ss-item__title, .ss-item:focus-visible .ss-item__title { color: var(--blue); text-decoration: underline; text-underline-offset: 3px; }
        .ss-empty { padding: 28px 0; text-align: center; color: var(--ink-3); font-family: 'Noto Serif', Georgia, serif; font-size: 14.5px; line-height: 1.7; }
        .ss-all {
          display: inline-flex; align-items: center; gap: 8px; margin-top: 16px; padding: 12px 18px;
          font-family: var(--head); font-size: 12px; font-weight: 600; letter-spacing: 0.03em;
          text-transform: uppercase; color: #fff; text-decoration: none; background: var(--navy);
          border: 1px solid var(--navy); border-radius: 6px; transition: background 0.15s, border-color 0.15s;
        }
        .ss-all:hover { background: var(--navy-2); border-color: var(--navy-2); }
        .ss-sheet :focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
        @media (prefers-reduced-motion: reduce) { .ss-overlay, .ss-sheet { transition: none; } }
      `}</style>

      <div
        className={`ss-overlay${show ? " ss-overlay--show" : ""}`}
        onClick={onClose}
      />
      <div
        className={`ss-sheet${show ? " ss-sheet--show" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Search articles"
      >
        <div className="ss-handle" />

        {/* Search field at the top */}
        <div className="ss-top">
          <label className="ss-field">
            <Search size={18} />
            <input
              ref={inputRef}
              className="ss-input"
              type="search"
              placeholder="Search articles"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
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
                <X size={16} />
              </button>
            )}
          </label>
          <button
            type="button"
            className="ss-close"
            aria-label="Close search"
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        {/* Recent articles / results */}
        <div className="ss-body">
          <div className="ss-label">
            {q ? `Results (${results.length})` : "Recent articles"}
          </div>

          {results.length === 0 ? (
            <p className="ss-empty">
              No articles match &ldquo;{query.trim()}&rdquo;.
            </p>
          ) : (
            results.map((a) => (
              <Link
                key={a.slug || a.title}
                href={articleHref(a)}
                className="ss-item"
                onClick={onClose}
              >
                <div className="ss-item__meta">
                  {a.category && (
                    <span className="ss-item__tag">
                      {categoryLabel(a.category)}
                    </span>
                  )}
                  {fmtDate(a.datePublished) && (
                    <span className="ss-item__date">
                      {fmtDate(a.datePublished)}
                    </span>
                  )}
                </div>
                <div className="ss-item__title">
                  <span>{a.title}</span>
                  <ArrowUpRight size={16} />
                </div>
              </Link>
            ))
          )}

          <Link href="/blog" className="ss-all" onClick={onClose}>
            Browse all posts <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </>
  );
}