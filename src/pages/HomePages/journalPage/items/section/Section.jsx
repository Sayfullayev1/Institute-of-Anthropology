import React, { useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import styles from './section.module.scss';
import { LanguageContext } from '@/context/LanguageContext';
import getApiUrl from '@/api/api';
import Pagination from '@/components/pagination/Pagination';

// Делится на 2, 3 и 4 — столько колонок бывает в сетке архива, поэтому
// последний ряд на странице всегда полный.
const ARCHIVE_PAGE_SIZE = 12;

const TABS = [
  { key: 'main', uz: 'Asosiy maʼlumotlar', en: 'General information' },
  { key: 'board', uz: 'Tahririyat kengashi', en: 'Editorial Board' },
  { key: 'archive', uz: 'Nashrlar arxivi', en: 'Issues archive' },
  { key: 'reference', uz: 'Maʼlumot materiallari', en: 'Reference materials' },
];

function MainInfo({ journal, language }) {
  const facts = [
    { label: 'ISSN', value: journal.issn },
    { label: language === 'en' ? 'Published since' : 'Nashr etilgan yili', value: journal.since },
    { label: language === 'en' ? 'Frequency' : 'Davriyligi', value: journal.periodicity[language] },
  ];

  return (
    <>
      <p className={styles.description}>{journal.description[language]}</p>

      <dl className={styles.facts}>
        {facts.map(({ label, value }) => (
          <div key={label} className={styles.fact}>
            <dt className={styles.fact__label}>{label}</dt>
            <dd className={styles.fact__value}>{value}</dd>
          </div>
        ))}
      </dl>

      <p className={styles.listLabel}>
        {language === 'en' ? 'The journal is included in the following indexes and databases:' : 'Jurnal quyidagi indeks va bazalarga kiritilgan:'}
      </p>
      <ul className={styles.list}>
        {journal.indexes[language].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {journal.link && (
        <a href={journal.link} target="_blank" rel="noopener noreferrer" className={styles.siteLink}>
          {journal.linkLabel[language]}
          <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
        </a>
      )}
    </>
  );
}

function EditorialBoard({ board, language }) {
  return (
    <>
      <div className={styles.chief}>
        <span className={styles.chief__label}>{language === 'en' ? 'Editor-in-Chief' : 'Bosh muharrir'}</span>
        <span className={styles.chief__name}>{board.chief.name}</span>
        <span className={styles.chief__degree}>{board.chief.degree[language]}</span>
      </div>

      <ul className={styles.members}>
        {board.members.map(({ name, degree }) => (
          <li key={name} className={styles.member}>
            <span className={styles.member__name}>{name}</span>
            {degree && <span className={styles.member__degree}>{degree[language]}</span>}
          </li>
        ))}
      </ul>
    </>
  );
}

function Archive({ apiPath, language }) {
  const listRef = useRef(null);
  const [page, setPage] = useState(1);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(false);

    axios.get(`${getApiUrl()}${apiPath}`, { params: { page, pageSize: ARCHIVE_PAGE_SIZE } })
      .then((response) => {
        if (!cancelled) setResult(response.data);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => { cancelled = true; };
  }, [apiPath, page]);

  // Номера страниц стоят под длинной сеткой — возвращаем к её началу.
  const handlePageChange = (newPage) => {
    setPage(newPage);
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (error) {
    return (
      <p className={styles.message}>
        {language === 'en' ? 'Failed to load issues' : 'Sonlarni yuklashda xatolik'}
      </p>
    );
  }

  if (result === null) {
    return (
      <p className={styles.message}>
        {language === 'en' ? 'Loading...' : 'Yuklanmoqda...'}
      </p>
    );
  }

  if (result.data.length === 0) {
    return (
      <p className={styles.message}>
        {language === 'en' ? 'No issues yet' : 'Hozircha sonlar yoʻq'}
      </p>
    );
  }

  return (
    <>
      {/* Пока грузится следующая страница, прежняя остаётся (полупрозрачной):
          если её убрать, страница сожмётся и прокрутка прыгнет. */}
      <ul
        ref={listRef}
        className={isLoading ? `${styles.issues} ${styles.issuesLoading}` : styles.issues}
        aria-busy={isLoading}
      >
        {result.data.map((item) => (
          <li key={item.id}>
            <Link to={language === 'en' ? `/journal/${item.id}` : `/${language}/journal/${item.id}`} className={styles.issue}>
              <div className={styles.issue__cover}>
                {item.coverImage && <img src={item.coverImage} alt="" loading="lazy" />}
              </div>
              <span className={styles.issue__title}>{item.title[language]}</span>
              {item.year && <span className={styles.issue__year}>{item.year}</span>}
            </Link>
          </li>
        ))}
      </ul>

      <Pagination
        currentPage={page}
        totalPages={result.totalPages}
        onPageChange={handlePageChange}
      />
    </>
  );
}

export default function Section({ journal }) {
  const { language } = useContext(LanguageContext);
  const [activeTab, setActiveTab] = useState('main');
  // Архив после первого открытия остаётся на странице (только скрывается) —
  // иначе возврат на вкладку сбрасывал бы её на первую страницу и заново
  // загружал список.
  const [hasOpenedArchive, setHasOpenedArchive] = useState(false);

  // "Tahririyat kengashi" и "Nashrlar arxivi" показываем только у журналов,
  // для которых есть эти данные.
  const tabs = TABS.filter((tab) => (
    (tab.key !== 'board' || journal.editorialBoard)
    && (tab.key !== 'archive' || journal.archiveApiPath)
  ));
  const activeTabData = tabs.find((tab) => tab.key === activeTab);

  const openTab = (key) => {
    setActiveTab(key);
    if (key === 'archive') setHasOpenedArchive(true);
  };

  return (
    <section className={styles.journal}>
      <div className={styles.side}>
        <img className={styles.cover} src={journal.image} alt={journal.title[language]} />

        <div className={styles.tabs}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={activeTab === tab.key ? `${styles.tab} ${styles.tabActive}` : styles.tab}
              aria-pressed={activeTab === tab.key}
              onClick={() => openTab(tab.key)}
            >
              {tab[language]}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.content}>
        <h2 className={styles.heading}>{activeTabData[language]}</h2>

        {activeTab === 'main' && <MainInfo journal={journal} language={language} />}

        {activeTab === 'board' && <EditorialBoard board={journal.editorialBoard} language={language} />}

        {hasOpenedArchive && (
          <div hidden={activeTab !== 'archive'}>
            <Archive apiPath={journal.archiveApiPath} language={language} />
          </div>
        )}

        {/* Пока файлов нет, это просто список, а не ссылки. */}
        {activeTab === 'reference' && (
          <ul className={styles.list}>
            {journal.reference[language].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
