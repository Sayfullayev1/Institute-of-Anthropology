import React from 'react';
import style from './main.module.scss';
import Category from '@/components/category/Category';
import Section from '@/pages/HomePages/journalPage/items/section/Section';
import Container from '@/components/container/Container';

export default function Main({ journal }) {

  const menuData = [
    {
      text: {
        uz: "Negiz bet",
        en: "Home",
      },
      link: "/",
    },
    {
      text: journal.title,
      link: journal.path,
    },
  ];

  return (
    <main className={style.main}>

      <Category data={menuData} />

      <Container>
        <Section journal={journal} />
      </Container>

    </main>
  );
}
