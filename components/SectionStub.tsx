import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface SectionStubProps {
  title: string;
  description: string;
}

export default function SectionStub({ title, description }: SectionStubProps) {
  return (
    <section className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-4 py-8">
      <div
        className="seasonal-surface w-full rounded-2xl border p-8 text-center shadow-2xl"
        style={{ boxShadow: "var(--shadow-glow)" }}
      >
        <p
          className="font-mono text-xs uppercase tracking-[0.2em]"
          style={{ color: "var(--accent)" }}
        >
          Section Preview
        </p>
        <h1
          className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: "var(--text-primary)" }}
        >
          {title}
        </h1>
        <p
          className="mx-auto mt-3 max-w-lg text-sm leading-relaxed sm:text-base"
          style={{ color: "var(--text-secondary)" }}
        >
          {description}
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors hover:bg-white/5"
            style={{
              borderColor: "var(--border-accent)",
              color: "var(--accent)",
            }}
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
