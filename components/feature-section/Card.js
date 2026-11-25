import React from 'react'

const Card = ({ feature }) => {
  return (
    <article className='flex flex-col items-center justify-center gap-4 text-center'>
      <img className='w-22 h-22 rounded-full' src={feature.image} alt={feature.title} />
      <h2 className='font-semibold'>{feature.title}</h2>
      <p className='text-[15px]'>your fans are available to help you</p>
    </article>
  )
}

export default Card
