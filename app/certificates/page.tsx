"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  Calendar,
  ExternalLink,
  Eye,
  FileText,
  ShieldCheck,
  X,
} from "lucide-react";
import { CERTIFICATES, type CertificateItem } from "@/data/certificates";

type CategoryFilter = "all" | CertificateItem["category"];

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "All Certificates" },
  { id: "Machine Learning", label: "Machine Learning" },
  { id: "Data Analytics", label: "Data Analytics" },
];

export default function CertificatesPage() {
  const [filter, setFilter] = useState<CategoryFilter>("all");
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  const items = useMemo(() => {
    if (filter === "all") return CERTIFICATES;
    return CERTIFICATES.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreviewCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewCert]);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Filter */}
      <div
        className="flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div>
          <p
            className="font-mono text-xs uppercase tracking-[0.2em]"
            style={{ color: "var(--accent)" }}
          >
            Verified Credentials
          </p>
          <h1
            className="mt-1.5 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: "var(--text-primary)" }}
          >
            Certificates
          </h1>
          <p
            className="mt-2 max-w-2xl text-sm sm:text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Completed the Stanford / DeepLearning.AI Machine Learning
            Specialization and DataCamp Associate Data Analyst certification.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter certificates"
          className="inline-flex shrink-0 flex-wrap items-center gap-1 self-start rounded-xl border p-1 sm:self-auto"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={active}
                className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  backgroundColor: active ? "var(--accent)" : "transparent",
                  color: active
                    ? "var(--accent-contrast)"
                    : "var(--text-muted)",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Certificates Grid */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {items.map((cert) => (
          <article
            key={cert.id}
            className={`seasonal-surface flex flex-col justify-between rounded-2xl border p-5 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 sm:p-6 ${
              cert.id === "ml-specialization" ? "md:col-span-2" : ""
            }`}
            style={{
              borderColor: cert.featured
                ? "var(--border-accent)"
                : "var(--border-subtle)",
              boxShadow: "var(--shadow-glow)",
            }}
          >
            <div>
              {/* Top Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--border-accent)",
                    color: "var(--accent)",
                  }}
                >
                  <Award className="h-3 w-3" />
                  {cert.category}
                  {cert.featured ? " · Flagship" : ""}
                </span>

                <span
                  className="inline-flex items-center gap-1.5 font-mono text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  {cert.date}
                </span>
              </div>

              {/* Title & Issuer */}
              <h2
                className="mt-3.5 text-xl font-bold tracking-tight sm:text-2xl"
                style={{ color: "var(--text-primary)" }}
              >
                {cert.title}
              </h2>
              <p
                className="mt-1 text-xs font-medium sm:text-sm"
                style={{ color: "var(--accent)" }}
              >
                {cert.issuer}
              </p>

              {/* Summary */}
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {cert.summary}
              </p>

              {/* Topics */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cert.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md border px-2 py-0.5 font-mono text-[11px]"
                    style={{
                      backgroundColor: "rgba(0, 0, 0, 0.25)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Footer Actions */}
            <div
              className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <span
                className="font-mono text-[11px]"
                style={{ color: "var(--text-muted)" }}
              >
                ID: {cert.credentialId}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-contrast)",
                  }}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Preview</span>
                </button>

                <a
                  href={encodeURI(cert.pdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/5"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--text-primary)",
                  }}
                >
                  <FileText
                    className="h-3.5 w-3.5"
                    style={{ color: "var(--accent)" }}
                  />
                  <span>PDF</span>
                </a>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-white/5"
                    style={{
                      borderColor: "var(--border-accent)",
                      color: "var(--accent)",
                    }}
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Inline PDF Preview Modal */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview of ${previewCert.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl"
            style={{
              backgroundColor: "var(--surface-strong)",
              borderColor: "var(--border-accent)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between border-b px-4 py-3 sm:px-5"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="min-w-0 pr-4">
                <h3
                  className="truncate text-sm font-semibold sm:text-base"
                  style={{ color: "var(--text-primary)" }}
                >
                  {previewCert.title}
                </h3>
                <p
                  className="truncate text-xs"
                  style={{ color: "var(--text-muted)" }}
                >
                  {previewCert.issuer} · {previewCert.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors hover:bg-white/10"
                style={{
                  borderColor: "var(--border-subtle)",
                  color: "var(--text-primary)",
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <iframe
              src={encodeURI(previewCert.pdfUrl)}
              title={previewCert.title}
              className="h-full w-full flex-1 bg-white"
            />
          </div>
        </div>
      )}
    </section>
  );
}
