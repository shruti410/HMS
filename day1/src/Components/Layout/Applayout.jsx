import React from 'react'
import Header from '../UI/Header/Header'
import { Outlet } from 'react-router-dom'
import Footer from '../UI/Footer'

const Applayout = () => {
  return (
    <>
    <Header />
    <Outlet />
    <Footer />
    </>
  )
}

export default Applayout
