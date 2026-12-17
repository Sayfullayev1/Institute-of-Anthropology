import React, { useState } from 'react';
import styles from './yearChart.module.scss';

// Столбики по годам: data = [{ year, count }]. Нужен на личной странице
// (Ilmiy ko‘rsatkichlar) и на странице Raqamli boshqaruv.
//   valueLabel(n, language) — подпись числа во всплывающей подсказке
//   caption, valueHeader   — заголовок и столбец таблицы для экранных дикторов
//   height                 — высота области столбиков (компактный вид — меньше)

export const formatNumber = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');

// Шкала из круглых чисел: шаг 1, 2 или 5 (×10ⁿ), 2–4 деления.
function niceScale(max) {
  if (max <= 1) return { top: 1, step: 1 };
  const rough = max / 3;
  const pow = 10 ** Math.floor(Math.log10(rough));
  const step = Math.max(1, Math.round([1, 2, 5, 10].map((m) => m * pow).find((s) => s >= rough)));
  return { top: Math.ceil(max / step) * step, step };
}

// Подписи годов не должны налезать друг на друга: при многих столбцах
// подписываем только каждый 2-й или 5-й год.
function labelStep(bars) {
  if (bars <= 8) return 1;
  if (bars <= 16) return 2;
  return 5;
}

export default function YearChart({ data, language, valueLabel, caption, valueHeader, height = 160 }) {
  const [active, setActive] = useState(null);
  const max = Math.max(...data.map((d) => d.count));
  const { top, step } = niceScale(max);
  const ticks = [];
  for (let t = top; t >= 0; t -= step) ticks.push(t);
  const yearStep = labelStep(data.length);
  const peak = data.findIndex((d) => d.count === max);

  return (
    <div className={styles.chart}>
      <div className={styles.chart__plot} style={{ height }} onMouseLeave={() => setActive(null)}>
        {ticks.map((t) => (
          <div key={t} className={t === 0 ? `${styles.chart__grid} ${styles.chart__baseline}` : styles.chart__grid} style={{ bottom: `${(t / top) * 100}%` }}>
            <span className={styles.chart__tick}>{formatNumber(t)}</span>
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
                  {i === peak && active === null && <span className={styles.chart__peak}>{formatNumber(d.count)}</span>}
                </div>
              )}
              {active === i && (
                <div
                  className={styles.chart__tooltip}
                  style={{ bottom: `${(d.count / top) * 100}%` }}
                  data-edge={i < 2 ? 'start' : i > data.length - 3 ? 'end' : undefined}
                >
                  <strong>{d.year}</strong>
                  <span>{valueLabel(d.count, language)}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.chart__years} aria-hidden="true">
        {data.map((d) => (
          <span key={d.year}>{d.year % yearStep === 0 || yearStep === 1 ? d.year : ''}</span>
        ))}
      </div>

      {/* Те же числа таблицей — для экранных дикторов. */}
      <table className={styles.srOnly}>
        <caption>{caption}</caption>
        <thead>
          <tr><th scope="col">{language === 'en' ? 'Year' : 'Yil'}</th><th scope="col">{valueHeader}</th></tr>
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
