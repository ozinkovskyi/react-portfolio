export default function About() {
  return (
    <article className="prose prose-invert max-w-none">
      <h1>About</h1>
      <p>
        I&apos;m an engineer based in the EU. I&apos;ve spent the last decade building
        backends, leading small teams, and occasionally writing about what I learn.
      </p>
      <p>
        Currently working on doc-code freshness tooling. Previously: payments infrastructure,
        consumer mobile, and one startup I won&apos;t name that didn&apos;t go anywhere.
      </p>
      <h2>What I&apos;m good at</h2>
      <ul>
        <li>Designing systems that survive their own success</li>
        <li>Talking technical things to non-technical people</li>
        <li>Identifying premature complexity and removing it</li>
      </ul>
      <h2>What I&apos;m not</h2>
      <ul>
        <li>A frontend specialist (I can ship UI, but it won&apos;t be art)</li>
        <li>A manager at heart (I&apos;ve done it, prefer building)</li>
        <li>A hot-take poster (this site is intentionally low-volume)</li>
      </ul>
    </article>
  );
}
