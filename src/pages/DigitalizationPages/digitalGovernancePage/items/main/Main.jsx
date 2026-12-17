import React from 'react';
import style from './main.module.scss';
import Category from '@/components/category/Category';
import Container from '@/components/container/Container';
import Section from '../section/Section';

export default function Main() {
  const menuData = [
    { text: { uz: 'Negiz bet', en: 'Home' }, link: '/' },
    { text: { uz: 'Raqamli boshqaruv', en: 'Digital Governance' }, link: '/digital-governance' },
  ];

  return (
    <main className={style.main}>
      <Category data={menuData} />

      <Container>
        <Section />
      </Container>
    </main>
  );
}
