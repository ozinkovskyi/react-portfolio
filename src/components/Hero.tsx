export default function Hero() {
  return (
    <section className="py-12">
      <h1 className="text-5xl font-bold tracking-tight">hi, I&apos;m me.</h1>
      <p className="text-xl text-zinc-300 mt-4">
        I build software systems and write about engineering tradeoffs.
        Currently working on doc-code freshness tooling.
      </p>
      <div className="mt-8 flex gap-4">
        <a href="/work" className="underline">Work</a>
        <a href="/about" className="underline">About</a>
        <a href="/contact" className="underline">Contact</a>
      </div>
    </section>
  );
}
