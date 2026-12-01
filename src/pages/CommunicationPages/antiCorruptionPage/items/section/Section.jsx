import React, { useContext } from 'react';

import style from './section.module.scss';
import Container from '@/components/container/Container';
import { LanguageContext } from '@/context/LanguageContext';
import posterImage from '@/public/images/antiCorruption/aksilkorrupsiya-haftaligi.jpg';

// Все данные страницы хранятся здесь, без бэкенда и админки.
const CONTENT = {
  uz: {
    posterAlt: 'Aksilkorrupsiya haftaligi. 9-dekabr — Xalqaro korrupsiyaga qarshi kurashish kuni',
    label: 'Axborot kampaniyasi',
    title: '“Xabar ber — adolatni ta’minla”',
    slogan: 'Har bir sukut — yangi oqibat. Befarq bo‘lma, korrupsiya hech kimni ayamaydi.',
    callText: 'Korrupsiyaga duch kelsangiz, Korrupsiyaga qarshi kurashish agentligining “Call-markazi” orqali murojaat qilishingizni so‘raymiz.',
    callLabel: '“Call-markaz”',
    contactsTitle: 'Fanlar akademiyasi aloqa kanallari va ishonch telefonlari',
  },
  en: {
    posterAlt: 'Anti-Corruption Week. 9 December — International Anti-Corruption Day',
    label: 'Information campaign',
    title: '“Report It — Ensure Justice”',
    slogan: 'Every silence has a new consequence. Do not be indifferent: corruption spares no one.',
    callText: 'If you encounter corruption, please contact the call centre of the Anti-Corruption Agency.',
    callLabel: 'Call centre',
    contactsTitle: 'Academy of Sciences contact channels and helplines',
  },
};

const CONTACTS = [
  {
    icon: 'fa-envelope',
    label: { uz: 'Elektron pochta', en: 'Email' },
    value: 'antikor@academy.uz',
    href: 'mailto:antikor@academy.uz',
  },
  {
    icon: 'fa-user-shield',
    label: {
      uz: 'Korrupsiyaga qarshi ichki nazorat bosh mutaxassisi',
      en: 'Chief Specialist for Internal Anti-Corruption Control',
    },
    value: '+998 71 233-73-31',
    href: 'tel:+998712337331',
  },
  {
    icon: 'fa-phone',
    label: { uz: 'Ishonch telefoni', en: 'Helpline' },
    value: '+998 71 233-56-23',
    href: 'tel:+998712335623',
  },
];

export default function Section() {
  const { language } = useContext(LanguageContext);
  const text = CONTENT[language];

  return (
    <section className={style.section}>
      <Container>
        <div className={style.campaign}>
          <img className={style.campaign__poster} src={posterImage} alt={text.posterAlt} width="980" height="980" />

          <div className={style.campaign__body}>
            <p className={style.campaign__label}>{text.label}</p>
            <h2 className={style.campaign__title}>{text.title}</h2>
            <p className={style.campaign__slogan}>{text.slogan}</p>
            <p className={style.campaign__text}>{text.callText}</p>

            <a className={style.call} href="tel:1253">
              <i className={`fa-solid fa-phone-volume ${style.call__icon}`} aria-hidden="true" />
              <span>
                <span className={style.call__label}>{text.callLabel}</span>
                <span className={style.call__number}>1253</span>
              </span>
            </a>
          </div>
        </div>

        <h2 className={style.contactsTitle}>{text.contactsTitle}</h2>

        <ul className={style.contacts}>
          {CONTACTS.map(({ icon, label, value, href }) => (
            <li key={href} className={style.contact}>
              <i className={`fa-solid ${icon} ${style.contact__icon}`} aria-hidden="true" />
              <div className={style.contact__body}>
                <p className={style.contact__label}>{label[language]}</p>
                <a className={style.contact__value} href={href}>{value}</a>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
