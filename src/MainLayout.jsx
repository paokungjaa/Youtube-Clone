import React from 'react'
import Nav from './components/Nav/Nav'
import Contents from './components/Contents/Contents'
import Sidebar from './components/Sidebar/Sidebar'



const MainLayout = () => {
  return (
    <section id="main-layout">
      <Nav></Nav>
      <Sidebar></Sidebar>
      <Contents></Contents>
  


    </section>
  )
}

export default MainLayout