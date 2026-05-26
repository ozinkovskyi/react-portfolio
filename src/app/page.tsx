import Hero from "@/components/Hero";
import CaseStudyCard from "@/components/CaseStudyCard";
import { getAllCaseStudies } from "@/lib/case-studies";

export default async function Home() {
  const studies = await getAllCaseStudies();

  return (
    <>
      <Hero />

      <section className="mt-24">
        <h2 className="text-2xl mb-6 font-bold">Selected work</h2>
        <div className="grid gap-4">
          {studies.map((s) => (
            <CaseStudyCard key={s.slug} study={s} />
          ))}
        </div>
      </section>
    </>
  );
}
