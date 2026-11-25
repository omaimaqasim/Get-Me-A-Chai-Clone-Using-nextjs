import React from 'react'
import Card from './Card'
const Features = () => {
const features = [
  {
    title: "Support Creators",
    image: "./man.gif",
  },
  {
    title: "Grow Your Journey",
    image: "./dollar.gif",
  },
  {
    title: "Connect With Fans",
    image: "./group.gif",
  },
];
  return (
   <section className='flex flex-col items-center justify-center gap-11 py-16'>

    <h1 className='text-2xl font-semibold '>Your fans can buy you a chai</h1>

    <div className='grid grid-cols-3 justify-around w-full'>

      {
        features.map((feature) => (
          <Card
            key={feature.title}
         feature={feature}
          />
        ))
      }

    
    </div>
   </section>
  )
}

export default Features
