"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, FileText } from "lucide-react";

const CV_VERSIONS = [
  {
    id: "ai-en",
    label: "AI & Data Science CV (EN)",
    file: "/cvs/Majd-Takai-Eddine-Zeghdar-Resume-AI.pdf",
  },
  {
    id: "web-en",
    label: "Full-Stack Web CV (EN)",
    file: "/cvs/Majd-Takai-Eddine-Zeghdar-Web.pdf",
  },
  {
    id: "work-fr",
    label: "Work CV (FR)",
    file: "/cvs/FECV.pdf",
  },
] as const;

export default function ResumeDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  const handleDownload = (file: string, label: string) => {
    const link = document.createElement("a");
    link.href = file;
    link.download = `Majd_Zeghdar_${label.replace(/[^a-zA-Z0-9]+/g, "_")}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setOpen(false);
  };

  return (
    <div className="relative inline-block" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all hover:scale-[1.02]"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: open ? "var(--border-accent)" : "var(--border-subtle)",
          color: "var(--text-primary)",
        }}
      >
        <Download className="h-4 w-4" style={{ color: "var(--accent)" }} />
        <span>Download CV</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          style={{ color: "var(--text-muted)" }}
        />
      </button>

      {open && (
        <div
          className="absolute left-0 top-full z-30 mt-2 w-60 rounded-xl border p-1.5 shadow-2xl"
          style={{
            backgroundColor: "var(--surface-strong)",
            borderColor: "var(--border-accent)",
          }}
        >
          {CV_VERSIONS.map((cv) => (
            <button
              key={cv.id}
              type="button"
              onClick={() => handleDownload(cv.file, cv.label)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-white/5"
              style={{ color: "var(--text-secondary)" }}
            >
              <FileText
                className="h-4 w-4 shrink-0"
                style={{ color: "var(--accent)" }}
              />
              <span>{cv.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
