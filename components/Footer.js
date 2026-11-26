import React from 'react'
import Link from 'next/link'
import { FaGithub, FaLinkedin } from 'react-icons/fa';
const Footer = () => {
  return (
   <footer className='flex items-center justify-between py-1 px-12 min-h-37.5 bg-gray-950'>
    <div className=' flex flex-col h-full'>

      <div className='flex flex-col gap-1'>
        <p>Copyright &copy; 2023 Get Me A Chai | All rights reserved!</p>
        <p className='text-gray-500 text-sm'>Made by Omaima Qasim with ❤️</p>
      </div>

      <div>
        <ul className='flex gap-4 *:hover:underline '>
          <li><Link href='/about'>About Us</Link></li>
          <li><Link href='/contact'>Contact Us</Link></li>
          <li><Link href='/privacy'>Privacy Policy</Link></li>
          <li><Link href='/terms'>Terms & Conditions</Link></li>
          <li><Link href='/faq'>Cancellation & Refund Policy</Link></li>
        </ul>
      </div>
     
    </div>

    <div className='flex flex-col items-center gap-4'>
      <p>Follow me on </p>
      <div className=' flex gap-2 *:transition-all *:duration-150 *:ease-in-out'>
        <button className='border border-zinc-400 hover:bg-gray-800 rounded-full py-2 px-4' >
           <Link href='https://github.com' className='flex gap-2 items-center' target='_blank' rel='noopener noreferrer'>
             <FaGithub />
             <span>Github</span>
           </Link>
        </button>
        <button className='border border-zinc-400 hover:bg-gray-800 rounded-full py-2 px-4' >
           <Link href='https://linkedin.com' className='flex gap-2 items-center' target='_blank' rel='noopener noreferrer'>
             <FaLinkedin />
              <span>LinkedIn</span>
           </Link>
        </button>
      </div>
    </div>
   </footer>
  )
}

export default Footer
