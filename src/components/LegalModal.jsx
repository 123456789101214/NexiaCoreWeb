"use client";

import React, { useEffect, useRef } from "react";

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export default function LegalModal({ isOpen, onClose, policy }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    // Lock page scroll on BOTH html and body, remember previous values
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const scrollEl = scrollRef.current;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (!scrollEl) return;

      const step = 120;
      const page = scrollEl.clientHeight * 0.8;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          scrollEl.scrollBy({ top: step, behavior: "smooth" });
          break;
        case "ArrowUp":
          e.preventDefault();
          scrollEl.scrollBy({ top: -step, behavior: "smooth" });
          break;
        case "PageDown":
        case " ":
          e.preventDefault();
          scrollEl.scrollBy({ top: page, behavior: "smooth" });
          break;
        case "PageUp":
          e.preventDefault();
          scrollEl.scrollBy({ top: -page, behavior: "smooth" });
          break;
        case "Home":
          e.preventDefault();
          scrollEl.scrollTo({ top: 0, behavior: "smooth" });
          break;
        case "End":
          e.preventDefault();
          scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: "smooth" });
          break;
      }
    };

    const handleWheel = (e) => {
      if (!scrollEl || e.ctrlKey) return; // allow pinch/ctrl zoom
      e.preventDefault();
      e.stopPropagation(); // keeps Lenis / page scroll libs from seeing it
      scrollEl.scrollTop += e.deltaY;
    };

    window.addEventListener("keydown", handleKeyDown, { passive: false });
    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });

    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("wheel", handleWheel, { capture: true });
    };
  }, [isOpen, onClose]);

  if (!isOpen || !policy) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 mt-12 sm:px-6">
      {/* Backdrop (touch-none stops iOS drag-scrolling the page behind) */}
      <div
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm touch-none animate-in fade-in duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-2xl max-h-[85dvh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300"
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-6 py-5 border-b border-slate-800">
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">{policy.title}</h3>
            <p className="text-xs text-slate-500 mt-1">Last Updated: {policy.lastUpdated}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600"
            aria-label="Close modal"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Scrollable Content */}
        <div
          ref={scrollRef}
          data-lenis-prevent
          className="flex-1 min-h-0 px-6 py-6 overflow-y-auto overscroll-contain [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-700 [&::-webkit-scrollbar-thumb]:rounded-full"
        >
          {policy.content}
        </div>

        {/* Footer */}
        <div className="shrink-0 px-6 py-5 border-t border-slate-800 flex justify-end bg-slate-900">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}