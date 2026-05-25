'use client';

export default function TasksPage() {
  return (
    <main className="min-h-screen p-4 max-w-[480px] mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => window.history.back()} className="text-xl">←</button>
        <h1 className="text-xl font-bold">Задачник</h1>
      </div>

      <div className="text-center py-12">
        <p className="text-4xl mb-4">📝</p>
        <p className="text-[var(--text-secondary)]">Страница задач — в разработке</p>
        <p className="text-sm text-[var(--text-secondary)] mt-2">Скоро здесь появится code editor</p>
      </div>
    </main>
  );
}
