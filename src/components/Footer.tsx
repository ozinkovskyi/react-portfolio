export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-6 mt-12 text-sm text-zinc-500">
      <div className="max-w-3xl mx-auto px-4 flex justify-between">
        <span>© 2026 me</span>
        <span>
          <a href="/rss.xml">RSS</a> · <a href="https://github.com/ozinkovskyi">GitHub</a>
        </span>
      </div>
    </footer>
  );
}
