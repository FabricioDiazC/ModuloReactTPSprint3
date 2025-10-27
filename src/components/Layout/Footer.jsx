import React from 'react';
import { navbarRedes } from '../../utils/navbarLinks';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-sky-950 text-white py-6">
      <div className="container mx-auto px-6 text-center">
        <div className="flex justify-center space-x-6 mb-4">
          {navbarRedes.map((link) => (
            <a
              key={link.id}
              href={link.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-transform duration-300 transform hover:scale-125"
            >
              <i className={`${link.icon} text-2xl text-white transition-all duration-300 hover:text-yellow-400`}></i>
            </a>
          ))}
        </div>
        <p>&copy; {currentYear} CARTamarca. Todos los derechos reservados.</p>
        <p className="text-sm text-gray-400 mt-2">
          Desarrollado con React y Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;