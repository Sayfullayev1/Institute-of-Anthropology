import React from 'react'
import './main.scss'

import Category from '@/components/category/Category'


export default function Main() {

  const menuData = [
    {
      text: {
        uz: "Negiz bet",
        en: "Home",
      },
      link: "/",
    },
    {
      text: {
        uz: "Aksilkorrupsiya",
        en: "Anti-Corruption",
      },
      link: "/anti-corruption",
    },
  ];


  return (
    <main className='anti-corruption-page__main'>


        <Category data={menuData}/>


    </main>
  )
}
