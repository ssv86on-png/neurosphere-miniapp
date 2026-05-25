'use client';

import { useState } from 'react';

const MOCK_OLYMPIADS = [
  {
    id: 1,
    title: 'Алгоритмы и структуры данных',
    status: 'active',
    daysLeft: 5,
    participants: 127,
    difficulty: 3,
    tags: ['Алгоритмы', 'Структуры данных'],
  },
  {
    id: 2,
    title: 'Нейросети для всех',
    status: 'upcoming',
    daysLeft: 0,
    participants: 0,
    difficulty: 2,
    tags: ['ИИ', 'ML'],
  },
  {
    id: 3,
    title: 'Web Security',
    status: 'finished',
    daysLeft: 0,
    participants: 89,
    difficulty: 4,
    tags: ['Security', 'Web'],
  },
];

export default function OlympiadsPage() {
  const [filter, setFilter] = useState<'all' | 'active' | 'upcoming' | 'finished'>('all');

  const filtered = filter === 'all' ? MOCK_OLYMPIADS : MOCK_OLYMPIADS.filter(o => o.status === filter);

  return (
    <main className="min-h-screen p-4 max-w-[480px] mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={() => window.history.back()} className="text-xl">←</button>
        <h1 className="text-xl font-bold">Олимпиады</h1>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {[
          { key: 'all', label: 'Все' },
          { key: 'active', label: 'Активные' },
          { key: 'upcoming', label: 'Скоро' },
          { key: 'finished', label: 'Прошедшие' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key as any)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              filter === f.key
                ? 'bg-[var(--accent)] text-white'
                : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Olympiad Cards */}
      <div className="space-y-3">
        {filtered.map((olympiad) => (
          <div key={olympiad.id} className="card">
            <div className="flex justify-between items-start mb-2">
              <h2 className="font-semibold">{olympiad.title}</h2>
              <span className={`text-xs px-2 py-1 rounded-full ${
                olympiad.status === 'active' ? 'bg-[var(--success)]/20 text-[var(--success)]' :
                olympiad.status === 'upcoming' ? 'bg-[var(--warning)]/20 text-[var(--warning)]' :
                'bg-gray-500/20 text-gray-400'
              }`}>
                {olympiad.status === 'active' ? 'Активная' :
                 olympiad.status === 'upcoming' ? 'Скоро' : 'Завершена'}
              </span>
            </div>
            
            {/* Tags */}
            <div className="flex gap-2 mb-3">
              {olympiad.tags.map(tag => (
                <span key={tag} className="text-xs text-[var(--text-secondary)] bg-black/20 px-2 py-1 rounded">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-sm text-[var(--text-secondary)] mb-3">
              {olympiad.status === 'active' && (
                <span>⏳ {olympiad.daysLeft} дней осталось</span>
              )}
              {olympiad.status === 'finished' && (
                <span>🏁 Завершена</span>
              )}
              {olympiad.status === 'upcoming' && (
                <span>🆕 Скоро</span>
              )}
              <span>👥 {olympiad.participants || '—'}</span>
            </div>

            {olympiad.status === 'active' && (
              <button className="btn-primary w-full text-sm">Участвовать</button>
            )}
            {olympiad.status === 'upcoming' && (
              <button className="w-full py-3 rounded-xl text-sm font-medium bg-[var(--bg-glass)] text-[var(--text-secondary)]">
                Напомнить
              </button>
            )}
            {olympiad.status === 'finished' && (
              <button className="w-full py-3 rounded-xl text-sm font-medium bg-[var(--bg-glass)] text-[var(--text-secondary)]">
                Посмотреть результаты
              </button>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
