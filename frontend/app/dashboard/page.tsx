export default function DashboardPage() {
  return (
    <main className="section">
      <h1 className="mb-6 text-3xl font-bold">Student Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">Courses Enrolled: 4</div>
        <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">Certificates: 2</div>
        <div className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">Subscription: Active (Yearly)</div>
      </div>
    </main>
  );
}
