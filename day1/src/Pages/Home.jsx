import React from 'react'
import Hero from './Hero'
import Doctors from './Doctors/Doctors'
import Contact from './Contact/Contact'
import Service from './Service/Service'
import CourseSlider from '../Components/CourselSlider'
import Category from './Category/Category';
import Review from './Review/Review'



const Home = () => {
  return (
    <>
    <CourseSlider />
    <Category />
    <Doctors />
    <Service />
    <Review />
    <Contact />
    </>
  )
}

export default Home
