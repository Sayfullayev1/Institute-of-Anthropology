import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import styles from './scholarlyStats.module.scss';
import { LanguageContext } from '@/context/LanguageContext';
import getApiUrl from '@/api/api';

// Научные показатели на личной странице: по ссылке на эту страницу сервер
// находит ORCID человека в списке ORCID (админка → Raqamlashtirish → ORCID)
// и отдаёт данные из ORCID и OpenAlex. Нет ORCID или данных — блока нет.

const TEXT = {
  heading: { uz: 'Ilmiy ko‘rsatkichlar', en: 'Research metrics' },
  works: { uz: 'Nashrlar', en: 'Publications' },
  citations: { uz: 'Iqtiboslar', en: 'Citations' },
  hIndex: { uz: 'h-indeks', en: 'h-index' },
  years: { uz: 'Nashr yillari', en: 'Publishing years' },
  perYear: { uz: 'Yillar bo‘yicha nashrlar', en: 'Publications per year' },
  latest: { uz: 'So‘nggi nashrlar', en: 'Recent publications' },
  year: { uz: 'Yil', en: 'Year' },
  count: { uz: 'Nashrlar soni', en: 'Publications' },
  source: { uz: 'Manba', en: 'Source' },
  daily: { uz: 'Ma’lumotlar har kuni yangilanadi.', en: 'Updated daily.' },
};

const WORK_TYPES = {
  'journal-article': { uz: 'Maqola', en: 'Journal article' },
  book: { uz: 'Kitob', en: 'Book' },
  'edited-book': { uz: 'Tahrir qilingan kitob', en: 'Edited book' },
  'book-chapter': { uz: 'Kitob bobi', en: 'Book chapter' },
  'conference-paper': { uz: 'Konferensiya materiali', en: 'Conference paper' },
  'conference-abstract': { uz: 'Konferensiya tezisi', en: 'Conference abstract' },
  'conference-poster': { uz: 'Konferensiya posteri', en: 'Conference poster' },
  review: { uz: 'Taqriz', en: 'Review' },
  'book-review': { uz: 'Kitobga taqriz', en: 'Book review' },
  'dissertation-thesis': { uz: 'Dissertatsiya', en: 'Dissertation' },
  dissertation: { uz: 'Dissertatsiya', en: 'Dissertation' },
  preprint: { uz: 'Preprint', en: 'Preprint' },
  'encyclopedia-entry': { uz: 'Ensiklopediya maqolasi', en: 'Encyclopedia entry' },
  report: { uz: 'Hisobot', en: 'Report' },
};

const formatNumber = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');

const countLabel = (n, language) => (language === 'en'
  ? `${n} publication${n === 1 ? '' : 's'}`
  : `${n} ta nashr`);

// Верх шкалы — круглое число, чтобы подписи оси были ровными.
function niceMax(max) {
  if (max <= 4) return Math.max(max, 1);
  const step = max <= 10 ? 2 : 5;
  return Math.ceil(max / step) * step;
}

// Подписи годов не должны налезать друг на друга: при многих столбцах
// подписываем только каждый 2-й или 5-й год.
function labelStep(bars) {
  if (bars <= 8) return 1;
  if (bars <= 16) return 2;
  return 5;
}

function YearChart({ data, language }) {
  const [active, setActive] = useState(null);
  const max = Math.max(...data.map((d) => d.count));
  const top = niceMax(max);
  const ticks = top % 2 === 0 && top > 2 ? [top, top / 2, 0] : [top, 0];
  const step = labelStep(data.length);
  const peak = data.findIndex((d) => d.count === max);

  return (
    <div className={styles.chart}>
      <div className={styles.chart__plot} onMouseLeave={() => setActive(null)}>
        {ticks.map((t) => (
          <div key={t} className={t === 0 ? `${styles.chart__grid} ${styles.chart__baseline}` : styles.chart__grid} style={{ bottom: `${(t / top) * 100}%` }}>
            <span className={styles.chart__tick}>{t}</span>
          </div>
        ))}

        <div className={styles.chart__bars} aria-hidden="true">
          {data.map((d, i) => (
            <div
              key={d.year}
              className={active === i ? `${styles.chart__slot} ${styles.chart__slotActive}` : styles.chart__slot}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              {d.count > 0 && (
                <div className={styles.chart__bar} style={{ height: `${(d.count / top) * 100}%` }}>
                  {i === peak && active === null && <span className={styles.chart__peak}>{d.count}</span>}
                </div>
              )}
              {active === i && (
                <div
                  className={styles.chart__tooltip}
                  style={{ bottom: `${(d.count / top) * 100}%` }}
                  data-edge={i < 2 ? 'start' : i > data.length - 3 ? 'end' : undefined}
                >
                  <strong>{d.year}</strong>
                  <span>{countLabel(d.count, language)}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.chart__years} aria-hidden="true">
        {data.map((d) => (
          <span key={d.year}>{d.year % step === 0 || step === 1 ? d.year : ''}</span>
        ))}
      </div>

      {/* Те же числа таблицей — для экранных дикторов. */}
      <table className={styles.srOnly}>
        <caption>{TEXT.perYear[language]}</caption>
        <thead>
          <tr><th scope="col">{TEXT.year[language]}</th><th scope="col">{TEXT.count[language]}</th></tr>
        </thead>
        <tbody>
          {data.map((d) => (
            <tr key={d.year}><td>{d.year}</td><td>{d.count}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ScholarlyStats({ link }) {
  const { language } = useContext(LanguageContext);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setStats(null);
    axios.get(`${getApiUrl()}/api/orcid/stats`, { params: { link } })
      .then((response) => { if (!cancelled) setStats(response.data.data); })
      .catch(() => {}); // нет данных — просто нет блока
    return () => { cancelled = true; };
  }, [link]);

  if (!stats || (!stats.works && stats.citations === null)) return null;

  const tiles = [
    stats.works > 0 && { key: 'works', value: formatNumber(stats.works), note: stats.worksSource === 'orcid' ? 'ORCID' : 'OpenAlex' },
    stats.citations !== null && { key: 'citations', value: formatNumber(stats.citations), note: 'OpenAlex' },
    stats.hIndex !== null && { key: 'hIndex', value: stats.hIndex, note: 'OpenAlex' },
    stats.firstYear && {
      key: 'years',
      value: stats.firstYear === stats.lastYear ? stats.firstYear : `${stats.firstYear}–${stats.lastYear}`,
      note: 'ORCID',
    },
  ].filter(Boolean);

  return (
    <section className={styles.stats}>
      <h2 className={styles.heading}>{TEXT.heading[language]}</h2>

      <dl className={styles.tiles}>
        {tiles.map((t) => (
          <div key={t.key} className={styles.tile}>
            <dt className={styles.tile__label}>{TEXT[t.key][language]}</dt>
            <dd className={styles.tile__value}>{t.value}</dd>
            <dd className={styles.tile__note}>{t.note}</dd>
          </div>
        ))}
      </dl>

      {stats.worksByYear.length >= 2 && (
        <>
          <h3 className={styles.subheading}>{TEXT.perYear[language]}</h3>
          <YearChart data={stats.worksByYear} language={language} />
        </>
      )}

      {stats.latest.length > 0 && (
        <>
          <h3 className={styles.subheading}>{TEXT.latest[language]}</h3>
          <ol className={styles.works}>
            {stats.latest.map((w, i) => (
              <li key={i} className={styles.work}>
                {w.url ? (
                  <a href={w.url} target="_blank" rel="noopener noreferrer" className={styles.work__title}>{w.title}</a>
                ) : (
                  <span className={styles.work__title}>{w.title}</span>
                )}
                <span className={styles.work__meta}>
                  {[w.journal, w.year, WORK_TYPES[w.type]?.[language]].filter(Boolean).join(' · ')}
                </span>
              </li>
            ))}
          </ol>
        </>
      )}

      <p className={styles.source}>
        {TEXT.source[language]}:{' '}
        <a href={`https://orcid.org/${stats.orcid}`} target="_blank" rel="noopener noreferrer">ORCID {stats.orcid}</a>
        {stats.openalexUrl && (
          <>
            {', '}
            <a href={stats.openalexUrl} target="_blank" rel="noopener noreferrer">OpenAlex</a>
          </>
        )}
        . {TEXT.daily[language]}
      </p>
    </section>
  );
}
