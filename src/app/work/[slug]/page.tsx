import { getCaseStudy, getAllCaseStudies } from "@/lib/case-studies";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const studies = await getAllCaseStudies();
  return studies.map((s) => ({ slug: s.slug }));
}

interface Props {
  params: { slug: string };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = await getCaseStudy(params.slug);
  if (!study) notFound();

  const { default: Content } = await import(`@/content/case-studies/${params.slug}.mdx`);

  return (
    <article className="prose prose-invert max-w-none">
      <header className="not-prose mb-8">
        <p className="text-sm text-zinc-500">{study.client} · {study.year}</p>
        <h1 className="text-3xl font-bold mt-2">{study.title}</h1>
        <p className="text-lg text-zinc-300 mt-2">{study.summary}</p>
      </header>
      <Content />
    </article>
  );
}
