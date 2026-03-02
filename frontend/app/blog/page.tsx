const posts = [
  { title: 'How to Start Coding in 2026', language: 'English' },
  { title: 'Yadda zaka fara software development', language: 'Hausa' }
];

export default function BlogPage() {
  return (
    <main className="section">
      <h1 className="mb-6 text-3xl font-bold">Blog</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {posts.map((post) => (
          <article key={post.title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
            <p className="text-xs uppercase tracking-wide text-brand-600">{post.language}</p>
            <h2 className="mt-2 text-xl font-semibold">{post.title}</h2>
          </article>
        ))}
      </div>
    </main>
  );
}
