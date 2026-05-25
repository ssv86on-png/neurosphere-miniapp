'use client';

export default function ProfilePage() {
  return (
    <main className="min-h-screen p-4 max-w-[480px] mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => window.history.back()} className="text-xl">←</button>
        <h1 className="text-xl font-bold">👤 Профиль</h1>
      </div>

      <div className="card text-center py-8 mb-4">
        <div className="w-16 h-16 rounded-full bg-[var(--accent)] flex items-center justify-center text-2xl font-bold mx-auto mb-3">
          И
        </div>
        <h2 className="text-lg font-bold">Иван Петров</h2>
        <p className="text-sm text-[var(--text-secondary)]">@ivan_p</p>
      </div>

      <div className="card mb-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-[var(--text-secondary)]">Уровень</span>
          <span className="font-semibold">Новичок 🌰</span>
        </div>
        <div className="progress-bar mb-2">
          <div className="progress-fill" style={{ width: '24%' }} />
        </div>
        <div className="text-xs text-[var(--text-secondary)]">XP: 1,240 / 5,000</div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Решено', value: '42', icon: '✅' },
          { label: 'Стрик', value: '7 дней', icon: '🔥' },
          { label: 'Побед', value: '1', icon: '🏆' },
        ].map((stat) => (
          <div key={stat.label} className="card text-center py-4">
            <div className="text-xl mb-1">{stat.icon}</div>
            <div className="font-bold text-lg">{stat.value}</div>
            <div className="text-xs text-[var(--text-secondary)]">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {['🏅 Достижения', '📜 Сертификат', '⚙️ Настройки'].map((item) => (
          <button key={item} className="card w-full text-left flex items-center justify-between py-4">
            <span className="text-sm">{item}</span>
            <span className="text-[var(--text-secondary)]">→</span>
          </button>
        ))}
      </div>
    </main>
  );
}
