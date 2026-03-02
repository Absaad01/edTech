const courses = [
  { title: 'Fullstack JavaScript', language: 'English', level: 'Beginner', progress: 45 },
  { title: 'Gabatarwa ga Python', language: 'Hausa', level: 'Intermediate', progress: 20 }
];

export default function CoursesPage() {
  return (
    <main className="section">
      <h1 className="mb-6 text-3xl font-bold">Courses</h1>
      <div className="space-y-4">
        {courses.map((course) => (
          <article key={course.title} className="rounded-2xl border border-slate-200 p-5 dark:border-slate-800">
            <h2 className="text-xl font-semibold">{course.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">{course.language} · {course.level}</p>
            <div className="mt-3 h-2 rounded bg-slate-200 dark:bg-slate-800">
              <div style={{ width: `${course.progress}%` }} className="h-full rounded bg-brand-600" />
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
