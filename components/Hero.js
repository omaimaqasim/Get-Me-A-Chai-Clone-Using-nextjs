import React from 'react'
import Link from 'next/link'
const Hero = () => {
  return (
    <section className='flex flex-col items-center justify-center gap-8 h-screen'>
          {/* Glow */}
          <div
            className="
              absolute
              left-100
              -top-50
              -z-10
              -translate-x-1/2
              h-[700px]
              w-[700px]
              rounded-full
              bg-[radial-gradient(circle_400px_at_50%_50%,#fbfbfb36,transparent)]
            "
          />

      <div className=' flex items-center justify-center '>
        <h1 className='font-bold text-6xl leading-none  '>Get Me A Chai</h1>
      
        <img src="/tea.gif" alt="Chai" className='w-20 h-20 translate-y-[-6px] object-contain' />


      </div>

      <p className='font-semibold text-lg'>A Crowdfunding platform for creaters. Get funded by your fans and followers. Start Now!</p>

      <div className='flex  gap-2 '>


        <button type="button" className="text-white cursor-pointer bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-xl text-sm px-4 py-2.5 text-center leading-5">
          <Link href="/login">Start Here</Link>
        </button>

        <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-xl text-sm px-4 py-2.5 text-center leading-5">
          <Link href="/about">Read More</Link>

        </button>
      </div>

    </section>
  )
}

export default Hero
