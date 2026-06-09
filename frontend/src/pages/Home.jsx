import React from 'react'
import MainBanner from '../components/MainBanner'
import Categories from '../components/Categories'
import BestSeller from '../components/BestSeller'
import BottomBanner from '../components/BottomBanner'
import NewsLetter from '../components/NewsLetter'

const Home = () => {
  return (
    <div className='mt-10'>
      <MainBanner />
      <Categories />
      <div className="mb-12 md:mb-16">
      <BestSeller />
      </div>
      <BottomBanner />
      <NewsLetter />
    </div>
  )
}

export default Home