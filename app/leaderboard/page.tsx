'use client';

export default function LeaderboardPage() {
  return (
    <main className="min-h-screen p-4 max-w-[480px] mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => window.history.back()} className="text-xl">←</button>
        <h1 className="text-xl font-bold">🏆 Рейтинг</h1>
      </div>

      <div className="flex gap-2 mb-4">
        {['Неделя', 'Месяц', 'Все'].map((period) => (
          <button
            key={period}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              period === 'Неделя'
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      <div className="space-y-1">
        {[
          { rank: 1, name: 'Анна К.', xp: '4 520', medal: '🥇' },
          { rank: 2, name: 'Иван П.', xp: '3 800', medal: '🥈' },
          { rank: 3, name: 'Максим Р.', xp: '2 900', medal: '🥉' },
          { rank: 4, name: 'Елена С.', xp: '2 100', medal: '' },
          { rank: 5, name: 'Дмитрий В.', xp: '1 800', medal: '' },
          { rank: 6, name: 'Ольга К.', xp: '1 500', medal: '' },
          { rank: 7, name: 'Сергей Н.', xp: '1 300', medal: '' },
          { rank: 15, name: 'Вы', xp: '1 240', medal: '🎯', highlight: true },
        ].map((item) => (
          <div
            key={item.rank}
            className={`flex items-center justify-between py-3 px-4 rounded-lg ${
              item.highlight ? 'bg-[var(--accent)]/10 border border-[var(--accent)]/30' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="w-8 text-center text-sm font-bold text-[var(--text-secondary)]">
                {item.medal || `#${item.rank}`}
              </span>
              <span className={`text-sm ${item.highlight ? 'font-semibold' : ''}`}>{item.name}</span>
            </div>
            <span className="text-sm text-[var(--text-secondary)]">{item.xp} XP</span>
          </div>
        ))}
      </div>
    </main>
  );
}
