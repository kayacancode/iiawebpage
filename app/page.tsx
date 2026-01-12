export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white px-8 py-24 md:px-16 md:py-32">
      <div className="max-w-2xl">
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-full bg-white/10 blur-sm animate-pulse" />
        </div>

        <p className="mb-2">Hi.</p>

        <p className="mb-6">I&apos;m Kaya Jones.</p>

        <p className="mb-6">
          I&apos;m building Institutional Intelligence — a term I coined for the
          layer that finally solves data silos in organizations.
        </p>

        <p className="mb-6">
          Every day, high-value decisions, exceptions, and insights happen
          across scattered tools: Gmail, Slack, Zoom, Drive, Notion, Airtable,
          Salesforce, voice memos, personal notes.
        </p>

        <div className="mb-6 space-y-1">
          <p>The context — the full &quot;why&quot; behind every judgment — disappears into silos.</p>
          <p>When someone leaves, it&apos;s gone.</p>
          <p>When teams scale, it&apos;s reinvented.</p>
          <p>When AI agents run, they start blind.</p>
        </div>

        <p className="mb-6">
          Institutional Intelligence captures that context automatically,
          connects it across everything, and makes it searchable, reusable, and
          compounding — so your organization stops forgetting and starts getting
          smarter with every decision.
        </p>

        <div className="mb-6 space-y-1">
          <p>If you&apos;re tired of data silos swallowing your knowledge,</p>
          <p>and want a system that remembers what nothing else does,</p>
        </div>

        <p className="mb-6">
          reach out:{" "}
          <a
            href="mailto:kaya@forever22studios.com"
            className="underline hover:opacity-80"
          >
            kaya@forever22studios.com
          </a>
        </p>

        <p className="mb-6">Let&apos;s talk about it. View our demo today.</p>

      </div>
    </main>
  );
}
