import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import styles from './section.module.scss';
import { LanguageContext } from '@/context/LanguageContext';
import getApiUrl from '@/api/api';
import YearChart, { formatNumber } from '@/components/yearChart/YearChart';
import { ORCID_GROUPS } from '../../../orcidGroups';
import { countryName } from './countryNames';

// Общая научная статистика института по ORCID всех сотрудников (список ведётся
// в админке, раздел ORCID). Считает сервер (/api/orcid/institute-stats), раз
// в сутки; здесь только вывод.

const T = {
  intro: {
    uz: 'Institut olimlarining ORCID profillari va OpenAlex ochiq ilmiy bazasi asosidagi umumiy ko‘rsatkichlar. Hammualliflikda yozilgan ish bir marta hisoblanadi.',
    en: 'Institute-wide figures based on our researchers’ ORCID profiles and the OpenAlex open research database. A work written by several of our researchers is counted once.',
  },
  loading: { uz: 'Ma’lumotlar yig‘ilmoqda, biroz kuting...', en: 'Collecting data, please wait...' },
  error: { uz: 'Ma’lumotlarni yuklab bo‘lmadi. Keyinroq urinib ko‘ring.', en: 'Could not load the data. Please try again later.' },
  works: { uz: 'Nashrlar', en: 'Publications' },
  citations: { uz: 'Iqtiboslar', en: 'Citations' },
  hIndex: { uz: 'h-indeks', en: 'h-index' },
  researchers: { uz: 'Tadqiqotchilar', en: 'Researchers' },
  researchersNote: { uz: 'ORCID raqami bilan', en: 'with an ORCID iD' },
  countries: { uz: 'Hamkor davlatlar', en: 'Partner countries' },
  openAccess: { uz: 'Ochiq kirishda', en: 'Open access' },
  citesPerYear: { uz: 'Yillar bo‘yicha iqtiboslar', en: 'Citations per year' },
  worksPerYear: { uz: 'Yillar bo‘yicha nashrlar', en: 'Publications per year' },
  lastYears: { uz: 'so‘nggi 15 yil', en: 'last 15 years' },
  byDepartment: { uz: 'Bo‘limlar bo‘yicha nashrlar', en: 'Publications by department' },
  collaboration: { uz: 'Xalqaro hamkorlik', en: 'International collaboration' },
  collaborationNote: { uz: 'Hammualliflar davlati bo‘yicha birgalikdagi ishlar', en: 'Joint works by co-author country' },
  topCited: { uz: 'Eng ko‘p iqtibos olingan ishlar', en: 'Most cited works' },
  ourAuthors: { uz: 'Institut mualliflari', en: 'Institute authors' },
  table: { uz: 'Tadqiqotchilar', en: 'Researchers' },
  tableNote: { uz: 'Saralash uchun ustun sarlavhasini bosing', en: 'Click a column header to sort' },
  name: { uz: 'F.I.Sh.', en: 'Name' },
  department: { uz: 'Bo‘lim', en: 'Department' },
};

const citationsLabel = (n, language) => (language === 'en'
  ? `${formatNumber(n)} citation${n === 1 ? '' : 's'}`
  : `${formatNumber(n)} ta iqtibos`);

const worksLabel = (n, language) => (language === 'en'
  ? `${n} publication${n === 1 ? '' : 's'}`
  : `${n} ta nashr`);

const researchersLabel = (n, language) => (language === 'en'
  ? `${n} researcher${n === 1 ? '' : 's'}`
  : `${n} ta tadqiqotchi`);

function formatDate(iso) {
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}

function groupTitle(key, language) {
  return ORCID_GROUPS.find((g) => g.key === key)?.title[language] || key;
}

function PersonLink({ person, language }) {
  if (!person.link) return person.name;
  if (person.link.startsWith('/')) {
    return <Link to={language === 'en' ? person.link : `/${language}${person.link}`}>{person.name}</Link>;
  }
  return <a href={person.link} target="_blank" rel="noopener noreferrer">{person.name}</a>;
}

// Горизонтальные полосы: rows = [{ key, label, sub, value }], по убыванию.
function BarList({ rows }) {
  const max = Math.max(...rows.map((r) => r.value), 1);
  return (
    <ul className={styles.bars}>
      {rows.map((r) => (
        <li key={r.key} className={styles.bars__row}>
          <span className={styles.bars__label}>
            {r.label}
            {r.sub && <small>{r.sub}</small>}
          </span>
          <span className={styles.bars__value}>{formatNumber(r.value)}</span>
          <span className={styles.bars__track} aria-hidden="true">
            <span className={styles.bars__bar} style={{ width: `${(r.value / max) * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

const COLUMNS = [
  { key: 'name', numeric: false },
  { key: 'department', numeric: false },
  { key: 'works', numeric: true },
  { key: 'citations', numeric: true },
  { key: 'hIndex', numeric: true },
];

function ResearchersTable({ people, language }) {
  const [sort, setSort] = useState({ key: 'citations', desc: true });

  const rows = useMemo(() => {
    const value = (p) => (sort.key === 'department' ? groupTitle(p.group, language) : p[sort.key]);
    return [...people].sort((a, b) => {
      const va = value(a);
      const vb = value(b);
      if (va === null && vb === null) return 0;
      if (va === null) return 1; // без данных — всегда в конце
      if (vb === null) return -1;
      const diff = typeof va === 'string' ? va.localeCompare(vb) : va - vb;
      return (sort.desc ? -diff : diff) || (b.citations || 0) - (a.citations || 0) || (b.works || 0) - (a.works || 0);
    });
  }, [people, sort, language]);

  const toggle = (col) => setSort((prev) => (prev.key === col.key
    ? { key: col.key, desc: !prev.desc }
    : { key: col.key, desc: col.numeric }));

  const header = { name: T.name, department: T.department, works: T.works, citations: T.citations, hIndex: T.hIndex };

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {COLUMNS.map((col) => {
              const active = sort.key === col.key;
              return (
                <th
                  key={col.key}
                  scope="col"
                  className={`${col.numeric ? styles.num : ''} ${col.key === 'department' ? styles.deptCol : ''}`}
                  aria-sort={active ? (sort.desc ? 'descending' : 'ascending') : 'none'}
                >
                  <button type="button" onClick={() => toggle(col)} className={active ? styles.sortActive : undefined}>
                    {header[col.key][language]}
                    <span aria-hidden="true">{active ? (sort.desc ? ' ↓' : ' ↑') : ''}</span>
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.orcid}>
              <td className={styles.nameCell}><PersonLink person={p} language={language} /></td>
              <td className={styles.deptCol}>{groupTitle(p.group, language)}</td>
              <td className={styles.num}>{p.works ? formatNumber(p.works) : '—'}</td>
              <td className={styles.num}>{p.citations !== null ? formatNumber(p.citations) : '—'}</td>
              <td className={styles.num}>{p.hIndex !== null ? p.hIndex : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Section() {
  const { language } = useContext(LanguageContext);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    axios.get(`${getApiUrl()}/api/orcid/institute-stats`, { timeout: 120000 })
      .then((response) => { if (!cancelled) setStats(response.data.data); })
      .catch(() => { if (!cancelled) setError(true); });
    return () => { cancelled = true; };
  }, []);

  if (error) return <p className={styles.message}>{T.error[language]}</p>;
  if (!stats) return <p className={styles.message}>{T.loading[language]}</p>;

  const oaPercent = stats.openalexWorks ? Math.round((stats.openAccess / stats.openalexWorks) * 100) : null;
  const tiles = [
    { key: 'works', value: formatNumber(stats.works), note: 'ORCID' },
    { key: 'citations', value: formatNumber(stats.citations), note: 'OpenAlex' },
    { key: 'hIndex', value: stats.hIndex, note: 'OpenAlex' },
    { key: 'researchers', value: stats.researchers, note: T.researchersNote[language] },
    { key: 'countries', value: stats.countries.length, note: 'OpenAlex' },
    oaPercent !== null && {
      key: 'openAccess',
      value: `${oaPercent}%`,
      note: language === 'en'
        ? `${stats.openAccess} of ${stats.openalexWorks} works`
        : `${stats.openalexWorks} ta ishdan ${stats.openAccess} tasi`,
    },
  ].filter(Boolean);

  const departments = [...stats.departments]
    .sort((a, b) => b.works - a.works)
    .map((d) => ({ key: d.group, label: groupTitle(d.group, language), sub: researchersLabel(d.researchers, language), value: d.works }));

  const countries = stats.countries.slice(0, 10)
    .map((c) => ({ key: c.code, label: countryName(c.code, language), value: c.count }));

  return (
    <div className={styles.page}>
      <p className={styles.intro}>{T.intro[language]}</p>

      <dl className={styles.tiles}>
        {tiles.map((t) => (
          <div key={t.key} className={styles.tile}>
            <dt className={styles.tile__label}>{T[t.key][language]}</dt>
            <dd className={styles.tile__value}>{t.value}</dd>
            <dd className={styles.tile__note}>{t.note}</dd>
          </div>
        ))}
      </dl>

      <div className={styles.pair}>
        {stats.citationsByYear.length >= 2 && (
          <section className={styles.card}>
            <h2 className={styles.card__title}>{T.citesPerYear[language]}</h2>
            <p className={styles.card__note}>OpenAlex · {T.lastYears[language]}</p>
            <YearChart
              data={stats.citationsByYear}
              language={language}
              valueLabel={citationsLabel}
              caption={T.citesPerYear[language]}
              valueHeader={T.citations[language]}
            />
          </section>
        )}
        {stats.worksByYear.length >= 2 && (
          <section className={styles.card}>
            <h2 className={styles.card__title}>{T.worksPerYear[language]}</h2>
            <p className={styles.card__note}>ORCID · {T.lastYears[language]}</p>
            <YearChart
              data={stats.worksByYear}
              language={language}
              valueLabel={worksLabel}
              caption={T.worksPerYear[language]}
              valueHeader={T.works[language]}
            />
          </section>
        )}
      </div>

      <div className={styles.pair}>
        <section className={styles.card}>
          <h2 className={styles.card__title}>{T.byDepartment[language]}</h2>
          <p className={styles.card__note}>ORCID</p>
          <BarList rows={departments} />
        </section>
        {countries.length > 0 && (
          <section className={styles.card}>
            <h2 className={styles.card__title}>{T.collaboration[language]}</h2>
            <p className={styles.card__note}>{T.collaborationNote[language]} · OpenAlex</p>
            <BarList rows={countries} />
          </section>
        )}
      </div>

      {stats.topCited.length > 0 && (
        <section className={styles.card}>
          <h2 className={styles.card__title}>{T.topCited[language]}</h2>
          <p className={styles.card__note}>OpenAlex</p>
          <ol className={styles.top}>
            {stats.topCited.map((w) => (
              <li key={w.url} className={styles.top__item}>
                <div className={styles.top__text}>
                  <a href={w.url} target="_blank" rel="noopener noreferrer" className={styles.top__title}>{w.title}</a>
                  <span className={styles.top__meta}>{[w.journal, w.year].filter(Boolean).join(' · ')}</span>
                  {w.staff.length > 0 && (
                    <span className={styles.top__meta}>{T.ourAuthors[language]}: {w.staff.join(', ')}</span>
                  )}
                </div>
                <span className={styles.top__count}>
                  <strong>{formatNumber(w.citations)}</strong>
                  <small>{T.citations[language].toLowerCase()}</small>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className={styles.card}>
        <h2 className={styles.card__title}>{T.table[language]}</h2>
        <p className={styles.card__note}>{T.tableNote[language]}</p>
        <ResearchersTable people={stats.people} language={language} />
      </section>

      <p className={styles.source}>
        {language === 'en'
          ? `Sources: ORCID — publications; OpenAlex — citations, h-index, collaboration and open access. Updated daily, last update ${formatDate(stats.updatedAt)}.`
          : `Manbalar: ORCID — nashrlar; OpenAlex — iqtiboslar, h-indeks, hamkorlik va ochiq kirish. Ma’lumotlar har kuni yangilanadi, so‘nggi yangilanish: ${formatDate(stats.updatedAt)}.`}
      </p>
    </div>
  );
}
