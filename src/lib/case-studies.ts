import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import matter from "gray-matter";

const CASE_STUDIES_DIR = join(process.cwd(), "src/content/case-studies");

export interface CaseStudyMeta {
  slug: string;
  title: string;
  summary: string;
  client: string;
  year: number;
  tags: string[];
}

export async function getAllCaseStudies(): Promise<CaseStudyMeta[]> {
  const files = await readdir(CASE_STUDIES_DIR);
  const studies = await Promise.all(
    files
      .filter((f) => f.endsWith(".mdx"))
      .map(async (f) => {
        const slug = f.replace(/\.mdx$/, "");
        const raw = await readFile(join(CASE_STUDIES_DIR, f), "utf8");
        const { data } = matter(raw);
        return {
          slug,
          title: data.title as string,
          summary: data.summary as string,
          client: data.client as string,
          year: data.year as number,
          tags: (data.tags as string[]) ?? [],
        };
      }),
  );
  return studies.sort((a, b) => b.year - a.year);
}

export async function getCaseStudy(slug: string): Promise<CaseStudyMeta | null> {
  const all = await getAllCaseStudies();
  return all.find((s) => s.slug === slug) ?? null;
}
