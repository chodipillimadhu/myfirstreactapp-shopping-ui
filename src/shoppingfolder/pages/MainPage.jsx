import { useState } from 'react'
import React from 'react'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { Gents,Ladies } from '../data'
import WomanCollections from '../components/WomanCollections'

const MainPage = () => {
  const[gentsFashion,setgentsFashion]=useState(Gents)
  const[ladiesFashion,setladiesFashion]=useState(Ladies)
  console.log(Gents)
  console.log(Ladies)

  return (
    <div>
      <Header/>
      <Banner/>
      <Collections gentsFashion={gentsFashion}/>
      <WomanCollections ladiesFashion={ladiesFashion}/>
      <Footer/>
        
    </div>
  )
}

export default MainPage