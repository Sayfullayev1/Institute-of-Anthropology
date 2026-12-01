import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';

import style from './section.module.scss';
import Container from '@/components/container/Container';
import StaffGrid from '@/components/staffGrid/StaffGrid';
import { LanguageContext } from '@/context/LanguageContext';
import getApiUrl from '@/api/api';
import menuData from '@/pages/PagesData/siteMapeData/SiteMapeData.json';
import normalizeName from './normalizeName';

// Отделы берём из меню («Bo‘limlar»): новый отдел, добавленный туда, сам
// появится и на этой странице.
const DEPARTMENT_SLUGS = menuData
  .flatMap((section) => section.items || [])
  .flatMap((item) => item.items || [])
  .map((item) => (item.link || '').replace(/^\//, ''))
  .filter((slug) => slug.endsWith('-department'));

export default function Section() {
  const { language } = useContext(LanguageContext);
  const inputRef = useRef(null);

  const [staff, setStaff] = useState(null); // null = загрузка
  const [hasError, setHasError] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    const api = getApiUrl();

    // allSettled, а не all: если не ответил один отдел, остальных всё равно
    // показываем, но предупреждаем, что список неполный.
    Promise.allSettled(
      DEPARTMENT_SLUGS.map((slug) => axios.get(`${api}/api/departments/${slug}/staff`))
    ).then((results) => {
      if (cancelled) return;
      const loaded = results.filter((result) => result.status === 'fulfilled');
      setStaff(loaded.flatMap((result) => result.value.data.data || []));
      setHasError(loaded.length < results.length);
    });

    return () => { cancelled = true; };
  }, []);

  // Общий список по алфавиту, без деления на отделы. searchText — имя на обоих
  // языках, чтобы человек находился независимо от языка страницы.
  const sortedStaff = useMemo(
    () => (staff || [])
      .map((member) => ({
        member,
        searchText: normalizeName(`${member.fullName?.uz || ''} ${member.fullName?.en || ''}`),
      }))
      .sort((a, b) => (a.member.fullName?.[language] || '')
        .localeCompare(b.member.fullName?.[language] || '', 'en', { sensitivity: 'base' })),
    [staff, language]
  );

  // Каждое слово запроса должно встретиться в имени — порядок слов не важен.
  const words = normalizeName(query).split(/\s+/).filter(Boolean);
  const foundStaff = sortedStaff
    .filter(({ searchText }) => words.every((word) => searchText.includes(word)))
    .map(({ member }) => member);

  const isLoading = staff === null;
  const isSearching = words.length > 0;
  const total = foundStaff.length;

  let countText = '';
  if (!isLoading && total > 0) {
    if (language === 'en') {
      countText = `${total} staff ${total === 1 ? 'member' : 'members'}${isSearching ? ' found' : ''}`;
    } else {
      countText = isSearching ? `${total} nafar xodim topildi` : `Jami ${total} nafar xodim`;
    }
  }

  const searchLabel = language === 'en' ? 'Search staff by name' : 'Xodimning ismi yoki familiyasi';

  const handleSubmit = (e) => {
    e.preventDefault();
    // Список уже отфильтрован по мере ввода — Enter только прячет клавиатуру телефона.
    inputRef.current?.blur();
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <section className={style.section}>
      <Container>
        <form className={style.search} role="search" onSubmit={handleSubmit}>
          <i className={`fa-solid fa-magnifying-glass ${style.search__icon}`} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className={style.search__input}
            placeholder={searchLabel}
            aria-label={searchLabel}
            autoComplete="off"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className={style.search__clear}
              aria-label={language === 'en' ? 'Clear' : 'Tozalash'}
              onClick={handleClear}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          )}
        </form>

        <p className={style.count} aria-live="polite">{countText}</p>

        {isLoading && (
          <p className={style.message}>{language === 'en' ? 'Loading...' : 'Yuklanmoqda...'}</p>
        )}

        {hasError && (
          <p className={style.message} role="alert">
            {language === 'en'
              ? 'Failed to load the full staff list. Please refresh the page.'
              : 'Xodimlar ro‘yxati to‘liq yuklanmadi. Sahifani yangilang.'}
          </p>
        )}

        {isSearching && sortedStaff.length > 0 && total === 0 && (
          <p className={style.message}>
            {language === 'en' ? 'No staff members found' : 'Bunday xodim topilmadi'}
          </p>
        )}

        {total > 0 && <StaffGrid staff={foundStaff} />}
      </Container>
    </section>
  );
}
