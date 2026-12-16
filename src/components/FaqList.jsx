import { useState } from 'react';

export default function FaqList({ questions, searchable = false }) {
  const [query, setQuery] = useState('');
  const term = query.trim().toLocaleLowerCase('id');
  const filtered = questions.filter((item) =>
    `${item.question} ${item.answer}`.toLocaleLowerCase('id').includes(term),
  );

  return (
    <div className="faq-content">
      {searchable && (
        <div className="faq-search">
          <label htmlFor="faq-search">Cari pertanyaan</label>
          <div className="faq-search-field">
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Misalnya: biaya, revisi, atau domain"
              aria-controls="faq-results"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')}>
                Hapus
              </button>
            )}
          </div>
          <p className="faq-count" role="status">
            {filtered.length} dari {questions.length} pertanyaan
          </p>
        </div>
      )}
      <div className="faq-list" id={searchable ? 'faq-results' : undefined}>
        {filtered.map((item) => (
          <details key={item.question}>
            <summary>
              {item.question}
              <span className="faq-indicator" aria-hidden="true" />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="faq-empty">
          Belum ada hasil yang cocok. Coba kata lain atau{' '}
          <a href="/kontak">tanyakan langsung kepada kami</a>.
        </p>
      )}
    </div>
  );
}
