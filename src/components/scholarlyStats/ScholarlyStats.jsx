import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import styles from './scholarlyStats.module.scss';
import { LanguageContext } from '@/context/LanguageContext';
import getApiUrl from '@/api/api';
import YearChart, { formatNumber } from '@/components/yearChart/YearChart';

// Научные показатели на личной странице: по ссылке на эту страницу сервер
// находит ORCID человека в списке ORCID (админка → Raqamlashtirish → ORCID)
// и отдаёт данные из ORCID и OpenAlex. Нет ORCID или данных — ничего не показываем.
//
// Страница вызывает useScholarlyStats(ссылка) сразу, вместе со своей загрузкой,
// и ставит две части: ScholarlySummary — цифры и график вверху, рядом с фото;
// ScholarlyDetails — последние работы ниже по странице.

const TEXT = {
  heading: { uz: 'Ilmiy ko‘rsatkichlar', en: 'Research metrics' },
  works: { uz: 'Nashrlar', en: 'Publications' },
  citations: { uz: 'Iqtiboslar', en: 'Citations' },
  hIndex: { uz: 'h-indeks', en: 'h-index' },
  years: { uz: 'Nashr yillari', en: 'Publishing years' },
  perYear: { uz: 'Yillar bo‘yicha nashrlar', en: 'Publications per year' },
  latest: { uz: 'So‘nggi nashrlar', en: 'Recent publications' },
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

const countLabel = (n, language) => (language === 'en'
  ? `${n} publication${n === 1 ? '' : 's'}`
  : `${n} ta nashr`);


const hasData = (stats) => Boolean(stats && (stats.works || stats.citations !== null));

// undefined — ещё грузится, null — показывать нечего, иначе — данные.
export function useScholarlyStats(link) {
  const [stats, setStats] = useState(undefined);

  useEffect(() => {
    let cancelled = false;
    setStats(undefined);
    axios.get(`${getApiUrl()}/api/orcid/stats`, { params: { link } })
      .then((response) => { if (!cancelled) setStats(hasData(response.data.data) ? response.data.data : null); })
      .catch(() => { if (!cancelled) setStats(null); });
    return () => { cancelled = true; };
  }, [link]);

  return stats;
}

// Цифры и график вверху страницы, рядом с фото.
export function ScholarlySummary({ stats }) {
  const { language } = useContext(LanguageContext);

  if (stats === null) return null;
  if (stats === undefined) {
    return <div className={`${styles.summary} ${styles.summaryLoading}`} aria-hidden="true" />;
  }

  const metrics = [
    stats.works > 0 && { key: 'works', value: formatNumber(stats.works) },
    stats.citations !== null && { key: 'citations', value: formatNumber(stats.citations) },
    stats.hIndex !== null && { key: 'hIndex', value: stats.hIndex },
    stats.firstYear && {
      key: 'years',
      value: stats.firstYear === stats.lastYear ? stats.firstYear : `${stats.firstYear}–${stats.lastYear}`,
    },
  ].filter(Boolean);

  return (
    <div className={styles.summary}>
      <dl className={styles.metrics}>
        {metrics.map((m) => (
          <div key={m.key} className={styles.metric}>
            <dt className={styles.metric__label}>{TEXT[m.key][language]}</dt>
            <dd className={styles.metric__value}>{m.value}</dd>
          </div>
        ))}
      </dl>

      {stats.worksByYear.length >= 2 && (
        <div className={styles.summary__chart}>
          <p className={styles.summary__chartTitle}>{TEXT.perYear[language]}</p>
          <YearChart
            data={stats.worksByYear}
            language={language}
            valueLabel={countLabel}
            caption={TEXT.perYear[language]}
            valueHeader={TEXT.count[language]}
            height={84}
          />
        </div>
      )}

      <p className={styles.summary__sources}>
        <i className="fa-brands fa-orcid" aria-hidden="true" />
        <a href={`https://orcid.org/${stats.orcid}`} target="_blank" rel="noopener noreferrer">ORCID</a>
        {stats.openalexUrl && (
          <>
            {' · '}
            <a href={stats.openalexUrl} target="_blank" rel="noopener noreferrer">OpenAlex</a>
          </>
        )}
        <span>· {TEXT.daily[language]}</span>
      </p>
    </div>
  );
}

// Последние работы — обычный раздел ниже по странице.
export function ScholarlyDetails({ stats }) {
  const { language } = useContext(LanguageContext);

  if (!stats || !stats.latest.length) return null;

  return (
    <section className={styles.details}>
      <h2 className={styles.heading}>{TEXT.latest[language]}</h2>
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
      <p className={styles.source}>
        {TEXT.source[language]}:{' '}
        <a href={`https://orcid.org/${stats.orcid}`} target="_blank" rel="noopener noreferrer">ORCID {stats.orcid}</a>
      </p>
    </section>
  );
}
