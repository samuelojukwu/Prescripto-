import React from 'react'
import Header from '../Componenets/Header'
import SpecialityMenu from '../Componenets/SpecialityMenu'
import TopDoctors from '../Componenets/TopDoctors'
import Banner from '../Componenets/Banner'


const Home = () => {
  return (
    <div>
        <Header/>
        <SpecialityMenu/>
        <TopDoctors/>
        <Banner/>
    </div>
  )
}

export default Home