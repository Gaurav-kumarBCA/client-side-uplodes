import React from 'react'
import Layout from '../component/Layout'

const Home = () => {
  return (
    <Layout>
      <div className='w-screen h-160 md:h-140   md:flex md:items-center justify-between md:justify-center md:gap-10'>
        <div className='h-80 w-87 ml-1 md:ml-0 md:h-100 md:w-100 '>
          <div className='h-60 w-87 md:w-100  gap-5 flex flex-col items-center justify-center'>
            <h1 className='text-6xl md:text-7xl text-purple-950'>Home Page</h1>
            <p className=' md:text-2xl text-purple-600'>Welcome to the Home Page!</p>
          </div>
        </div>
        <div className='h-80 w-87 ml-1 md:ml-0 md:h-100 md:w-150 shadow-xl/30 rounded-2xl bg-[url(/home2.png)] bg-center bg-cover'></div>
      </div>
    </Layout>
  )
}

export default Home