'use client';

export default function TutorPage() {
  return (
    <main className="min-h-screen p-4 max-w-[480px] mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => window.history.back()} className="text-xl">←</button>
        <h1 className="text-xl font-bold">🤖 AI-тьютор</h1>
      </div>

      <div className="mb-4">
        <p className="text-sm text-[var(--text-secondary)] mb-4">
          Привет! Что хочешь разобрать?
        </p>

        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: '📖', label: 'Разобрать задачу' },
            { icon: '📚', label: 'Объяснить тему' },
            { icon: '✍️', label: 'Проверить код' },
            { icon: '🎯', label: 'Тренировка' },
          ].map((item) => (
            <button key={item.label} className="card flex flex-col items-center py-6 gap-2">
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="card mt-4">
        <p className="text-xs text-[var(--text-secondary)] mb-2">Сообщение</p>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Напишите вопрос..."
            className="flex-1 bg-black/20 rounded-lg px-3 py-2 text-sm outline-none border border-transparent focus:border-[var(--accent)]"
          />
          <button className="btn-primary px-4 text-sm">→</button>
        </div>
        <button className="mt-2 text-xs text-[var(--text-secondary)] flex items-center gap-1">
          📎 Прикрепить фото задачи
        </button>
      </div>
    </main>
  );
}
