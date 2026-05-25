'use client';

import { useEffect, useState } from 'react';

interface User {
  id: number;
  username?: string;
  first_name: string;
}

const MOCK_USER: User = {
  id: 1,
  username: 'ivan_p',
  first_name: 'Иван',
};

export default function Dashboard() {
  const [user] = useState<User>(MOCK_USER);
  const [tg, setTg] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).Telegram?.WebApp) {
      const webapp = (window as any).Telegram.WebApp;
      webapp.ready();
      webapp.expand();
      setTg(webapp);
    }
  }, []);

  return (
    <main className="min-h-screen p-4 max-w-[480px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">
            🏆 Привет, {user.first_name}!
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">@neurosphere</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-[var(--accent)] flex items-center justify-center text-lg font-bold">
          {user.first_name[0]}
        </div>
      </div>

      {/* Level & XP */}
      <div className="card mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-[var(--text-secondary)]">Уровень: Новичок</span>
          <span className="text-sm font-semibold">🌰</span>
        </div>
        <div className="progress-bar mb-1">
          <div className="progress-fill" style={{ width: '24%' }} />
        </div>
        <div className="flex justify-between text-xs text-[var(--text-secondary)]">
          <span>XP: 1,240 / 5,000</span>
          <span>🔥 Стрик: 7 дней</span>
        </div>
      </div>

      {/* Daily Challenge */}
      <div className="card mb-4 border-l-4" style={{ borderLeftColor: 'var(--warning)' }}>
        <p className="text-sm text-[var(--text-secondary)] mb-2">Ежедневная задача</p>
        <p className="font-medium mb-3">Напиши функцию поиска в ширину (BFS)</p>
        <button className="btn-primary text-sm">▶ Решить</button>
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <a href="/olympiads" className="card flex flex-col items-center justify-center py-8 gap-2">
          <span className="text-3xl">🏆</span>
          <span className="font-semibold text-sm">Олимпиады</span>
          <span className="text-xs text-[var(--text-secondary)]">3 активных</span>
        </a>
        <a href="/tasks" className="card flex flex-col items-center justify-center py-8 gap-2">
          <span className="text-3xl">📝</span>
          <span className="font-semibold text-sm">Задачник</span>
          <span className="text-xs text-[var(--text-secondary)]">24 доступно</span>
        </a>
        <a href="/tutor" className="card flex flex-col items-center justify-center py-8 gap-2">
          <span className="text-3xl">🤖</span>
          <span className="font-semibold text-sm">AI-тьютор</span>
          <span className="text-xs text-[var(--text-secondary)]">Всегда рядом</span>
        </a>
        <a href="/leaderboard" className="card flex flex-col items-center justify-center py-8 gap-2">
          <span className="text-3xl">👑</span>
          <span className="font-semibold text-sm">Рейтинг</span>
          <span className="text-xs text-[var(--text-secondary)]">Топ недели</span>
        </a>
      </div>

      {/* Weekly Leaderboard Preview */}
      <div className="card">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold">🏆 Топ недели</h2>
          <a href="/leaderboard" className="text-xs text-[var(--accent)]">Все →</a>
        </div>
        {[
          { rank: 1, name: 'Анна К.', xp: '4 520', medal: '🥇' },
          { rank: 2, name: 'Иван П.', xp: '3 800', medal: '🥈' },
          { rank: 3, name: 'Вы', xp: '1 240', medal: '🎯', highlight: true },
        ].map((item) => (
          <div
            key={item.rank}
            className={`flex items-center justify-between py-2 px-3 rounded-lg mb-1 ${
              item.highlight ? 'bg-[var(--accent)]/10 border border-[var(--accent)]/30' : ''
            }`}
          >
            <div className="flex items-center gap-2">
              <span>{item.medal}</span>
              <span className={`text-sm ${item.highlight ? 'font-semibold' : ''}`}>{item.name}</span>
            </div>
            <span className="text-sm text-[var(--text-secondary)]">{item.xp} XP</span>
          </div>
        ))}
      </div>
    </main>
  );
}
