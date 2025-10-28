import React from 'react';
import { useTheme } from '../context/ThemeContext'; // Importa el hook

const ThemeButton = () => {
  const { theme, toggleTheme } = useTheme(); // Consume el contexto

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-md text-white cursor-pointer text-2xl"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <i className="bi bi-moon-fill"></i> // Muestra la luna en tema claro
      ) : (
        <i className="bi bi-sun-fill"></i> // Muestra el sol en tema oscuro
      )}
    </button>
  );
};

export default ThemeButton;