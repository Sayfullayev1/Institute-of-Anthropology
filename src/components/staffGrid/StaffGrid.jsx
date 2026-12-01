import React, { useContext } from 'react';
import { Link } from 'react-router-dom';

import style from './staffGrid.module.scss';
import UserPlaceholder from '@/components/userPlaceholder/UserPlaceholder';
import { LanguageContext } from '@/context/LanguageContext';

// Сетка карточек сотрудников — общая для страниц отделов и страницы «Xodimlar».
// Отдел для ссылки берём у самого сотрудника (departmentSlug приходит из API),
// поэтому в одном списке могут быть люди из разных отделов.
export default function StaffGrid({ staff }) {
  const { language } = useContext(LanguageContext);
  const langPrefix = language === 'en' ? '' : `/${language}`;

  return (
    <ul className={style.staffGrid}>
      {staff.map((member) => (
        <li key={member.id} className={style.staffGrid__item}>
          <Link
            to={`${langPrefix}/${member.departmentSlug}/staff/${member.slug}`}
            className={style.staffGrid__link}
          >
            <div className={style.staffGrid__photo}>
              {member.photo ? (
                <img src={member.photo} alt={member.fullName?.[language]} loading="lazy" />
              ) : (
                <div className={style.staffGrid__photoPlaceholder}>
                  <UserPlaceholder className={style.staffGrid__photoIcon} />
                </div>
              )}
            </div>
            <span className={style.staffGrid__name}>{member.fullName?.[language]}</span>
            <span className={style.staffGrid__position}>{member.position?.[language]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
