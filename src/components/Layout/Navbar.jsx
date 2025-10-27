import React, { useState } from 'react'
import { navbarLinks, navbarRedes } from '../../utils/navbarLinks';
import LogoNavbar from '../LogoNavbar';


const NavBar = () => {

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);

  }

  return (
    <nav className='w-full bg-opacity-70'>
      

      {/* VIEW DESKTOP */}
      <div className='flex justify-between items-center px-4 py-2 sm:px- sm:py-3 '>

        {/* LOGO */}
        <LogoNavbar/>

        {/* BOTON DE HAMBURGUESA */}
        <button
          className='md:hidden text-white p-2 cursor-pointer'
          onClick={toggleMenu}
        >
          <svg 
            className='w-6 h-6'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            {
              isOpen ? 
                <path 
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12' //X
                />
              :
                <path 
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d='M4 6h16M4 12h16M4 18h16' //Burger
                />
            }
            
          </svg>
        </button>

        {/* NAVIGATION LINKS DESKTOP */}
        <div className='hidden md:block'>
            <ul className='flex space-x-4 px-4'>
              {
                navbarLinks.map((link) =>(
                  <li key={link.id}>
                    <a href={link.link} className='text-sm text-white hover:text-red-600 transition-transform duration-100 transform hover:scale-100 inline-block'>{link.title}</a>
                </li>
                ))
              }

            </ul>
        </div>

        {/* NAVIGATION social desktop*/}
        <div className="hidden md:block">
            <ul className='flex space-x-4 px-4'>
              {navbarRedes.map((link) =>(
                  <li key={link.id}>
                    <a 
                    href={link.link}
                    target="_blank"
                    rel="noopener noreferrer" //para no trackear desde que pagina venimos
                    className='inline-block transirion-transform duration-300 transform hover:scale-125'
                    >
                      <i
                        className={`${link.icon} sm:text-2xl text-lg  text-white transition-all duration-300 hover:text-red-600` }
                      />
                    </a>
                </li>
              ))}
            </ul>

        </div>

      </div>

      {/* VIEW MOBILE */}
      <div className={`md:hidden absolute w-full bg-gray-600/60 transition-all duration-300 ${isOpen ? "opacity-100" : "opacity-0"} `}>
        {/* LINK */}
        <ul className='flex flex-col px-4 py-2'>
          {navbarLinks.map((link) =>(
            <li key={link.id} className='py-2 text-center'>
              <a 
                href={link.link}
                className='text-white hover:text-yellow-500 block'
                //onClick={}
              >
                {link.title}

              </a>
            </li>

          ))}

        </ul>

        {/* SOCIAL */}
        <ul className='flex space-x-4 px-4 py-2 border-t border-yellow-500 justify-center'>
          {navbarRedes.map((social) => (
            <li key={social.id}>
              <a 
                href={social.link}
                target="_blank"
                rel="noopener noreferrer" //para no trackear desde que pagina venimos
                className='inline-block'
              >
                <i className={`${social.icon} text-lg text-wite hover:text-yellow-500`} />
              </a>

            </li>
          ))}

        </ul>

      </div>

    </nav>
  )
}

export default NavBar