import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

import './section.scss';
import { LanguageContext } from '@/context/LanguageContext';
import getApiUrl from '@/api/api';

// Сами люди ведутся в админке (раздел ORCID), здесь только названия групп.
// Ключи и порядок — те же, что в orcidRoute на бэкенде и на странице админки.
//
// Ism har bir a'zo uchun bitta qator — ORCID sahifasining o'zida (orcid.org/<id>)
// qanday ko'rsatilsa, shundayligicha. Til bo'yicha tarjima qilinmaydi.
const GROUPS = [
    { key: 'administration', title: { uz: 'Boshqaruv', en: 'Administration' } },
    { key: 'geoanthropology-department', title: { uz: "Geoantropologiya bo'limi", en: 'Geoanthropology Department' } },
    { key: 'archaeological-anthropology-department', title: { uz: "Arxeologik antropologiya bo'limi", en: 'Archaeological Anthropology Department' } },
    { key: 'historical-anthropology-department', title: { uz: "Tarixiy antropologiya bo'limi", en: 'Historical Anthropology Department' } },
    { key: 'socio-cultural-anthropology-department', title: { uz: "Ijtimoiy-madaniy antropologiya bo'limi", en: 'Socio-Cultural Anthropology Department' } },
    { key: 'archaeological-geophysics-department', title: { uz: "Arxeologik geofizika bo'limi", en: 'Archaeological Geophysics Department' } },
];

// Имя — ссылка на личную страницу, если админ её прикрепил. Страницы нашего
// сайта приходят путём без языка ("/administration/..."), язык добавляем
// здесь; внешние адреса открываем в новой вкладке.
function MemberName({ member, language }) {
    const className = 'orcid-page__section__dept__member__name';

    if (!member.link) {
        return <span className={className}>{member.name}</span>;
    }

    const linkClassName = `${className} ${className}--link`;

    if (member.link.startsWith('/')) {
        return (
            <Link className={linkClassName} to={language === 'en' ? member.link : `/${language}${member.link}`}>
                {member.name}
            </Link>
        );
    }

    return (
        <a className={linkClassName} href={member.link} target="_blank" rel="noopener noreferrer">
            {member.name}
        </a>
    );
}

function GroupBlock({ title, members, language }) {
    return (
        <div className="orcid-page__section__dept">
            <h2 className="orcid-page__section__dept__title">{title[language]}</h2>

            <ul className="orcid-page__section__dept__list">
                {members.map((member) => (
                    <li key={member.id} className="orcid-page__section__dept__member">
                        <MemberName member={member} language={language} />
                        <a
                            className="orcid-page__section__dept__member__orcid"
                            href={`https://orcid.org/${member.orcid}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <i className="fa-brands fa-orcid" />
                            <span>{member.orcid}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Section() {
    const { language } = useContext(LanguageContext);
    const [list, setList] = useState(null); // null = загрузка
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        let cancelled = false;

        axios.get(`${getApiUrl()}/api/orcid`)
            .then((response) => {
                if (!cancelled) setList(response.data.data || []);
            })
            .catch(() => {
                if (!cancelled) setHasError(true);
            });

        return () => { cancelled = true; };
    }, []);

    if (hasError || list === null) {
        const errorText = language === 'en' ? 'Failed to load the list' : 'Ro‘yxatni yuklashda xatolik';
        const loadingText = language === 'en' ? 'Loading...' : 'Yuklanmoqda...';
        return (
            <section className="orcid-page__section">
                <p className="orcid-page__section__message">{hasError ? errorText : loadingText}</p>
            </section>
        );
    }

    return (
        <section className="orcid-page__section">
            {GROUPS.map(({ key, title }) => {
                const members = list.filter((member) => member.group === key);
                return members.length > 0 && (
                    <GroupBlock key={key} title={title} members={members} language={language} />
                );
            })}
        </section>
    );
}
