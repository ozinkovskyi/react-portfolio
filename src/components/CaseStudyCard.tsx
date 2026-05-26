import Link from "next/link";
import type { CaseStudyMeta } from "@/lib/case-studies";

export default function CaseStudyCard({ study }: { study: CaseStudyMeta }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="block border border-zinc-800 rounded-lg p-6 hover:border-zinc-600 transition-colors no-underline"
    >
      <div className="flex justify-between items-baseline">
        <h3 className="text-xl font-semibold text-zinc-100">{study.title}</h3>
        <span className="text-sm text-zinc-500">{study.year}</span>
      </div>
      <p className="text-zinc-400 mt-2">{study.summary}</p>
      <p className="text-xs text-zinc-500 mt-3 uppercase tracking-wide">
        {study.client}
      </p>
    </Link>
  );
}
