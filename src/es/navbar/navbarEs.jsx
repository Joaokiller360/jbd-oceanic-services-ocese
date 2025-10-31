import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

import Logo from '../componentes/logo/logo';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation(); // Obtiene la ubicación actual

  useEffect(() => {
    // Cierra el menú móvil cuando cambia la ubicación
    setIsOpen(false);
  }, [location]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className='fixed z-50 w-full bg-white shadow-lg'>
      <div className='px-2 mx-auto max-w-7xl sm:px-6 lg:px-8'>
        <div className='relative flex items-center justify-between h-28'>
          <div className='absolute inset-y-0 left-0 flex items-center transition-all sm:hidden'>
            {/* Mobile menu button */}
            <button
              type='button'
              className='inline-flex items-center justify-center p-2 transition-all rounded-md text-customRed hover:text-white hover:bg-customBlue focus:outline-none focus:ring-2 focus:ring-inset'
              aria-controls='mobile-menu'
              aria-expanded={isOpen}
              onClick={toggleMenu}
            >
              <span className='sr-only'>Open main menu</span>
              {!isOpen ? (
                <svg className='block w-6 h-6' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor' aria-hidden='true'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16m-7 6h7' />
                </svg>
              ) : (
                <svg className='block w-6 h-6' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor' aria-hidden='true'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12' />
                </svg>
              )}
            </button>
          </div>
          <div className='flex items-center justify-center flex-1 sm:items-stretch'>
            <a href='/' className='flex-shrink-0 sm:mr-10'>
              <Logo additionalClasses="h-20 w-auto" /> {/* Reemplaza 'logo.png' con el path del logo */}
            </a>
            <div className='items-center justify-center hidden sm:flex sm:ml-6'>
              <div className='flex space-x-4 text-customBlue'>
                {/* Navigation Links */}
                <NavLink to='/' activeClassName='text-customRed underline' className='px-3 py-2 text-sm font-medium rounded-md hover:text-text-customRed'>Inicio</NavLink>
                <NavLink to='/nosotros' activeClassName='text-customRed underline' className='px-3 py-2 text-sm font-medium rounded-md hover:text-text-customRed'>Nosotros</NavLink>
                <NavLink to='/linea-de-negocios' activeClassName='text-customRed underline' className='px-3 py-2 text-sm font-medium rounded-md hover:text-text-customRed'>Líneas de Negocios</NavLink>
                <NavLink to='/trabaja-con-nosotros' activeClassName='text-customRed underline' className='px-3 py-2 text-sm font-medium rounded-md hover:text-text-customRed'>Trabaja con Nosotros</NavLink>
                <NavLink to='/contacto' activeClassName='text-customRed underline' className='px-3 py-2 text-sm font-medium rounded-md hover:text-text-customRed'>Contacto</NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu, show/hide based on menu state. */}
      {isOpen && (
        <div className='grid items-center sm:hidden text-customBlue'>
          <div className='px-2 pt-2 pb-3 space-y-1 text-center'>
            <NavLink to='/' activeClassName='text-customRed' className='block px-3 py-2 text-sm font-medium rounded-md hover:text-customRed'>Inicio</NavLink>
            <NavLink to='/nosotros' activeClassName='text-customRed' className='block px-3 py-2 text-sm font-medium rounded-md hover:text-customRed'>Nosotros</NavLink>
            <NavLink to='/linea-de-negocios' activeClassName='text-customRed' className='block px-3 py-2 text-sm font-medium rounded-md hover:text-customRed'>Líneas de Negocios</NavLink>
            <NavLink to='/trabaja-con-nosotros' activeClassName='text-customRed' className='block px-3 py-2 text-sm font-medium rounded-md hover:text-customRed'>Trabaja con Nosotros</NavLink>
            <NavLink to='/contacto' activeClassName='text-customRed' className='block px-3 py-2 text-sm font-medium rounded-md hover:text-customRed'>Contacto</NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

// NavLink componente que añade la clase activa cuando se encuentra en la página actual
const NavLink = ({ to, activeClassName, className, children }) => {
  const location = useLocation(); // Obtiene la ubicación actual
  const isActive = location.pathname === to; // Verifica si el enlace está activo

  // Si está activo, añade la clase activa, de lo contrario, devuelve solo la clase normal
  const finalClassName = isActive ? `${className} ${activeClassName}` : className;

  return (
    <Link to={to} className={finalClassName}>
      {children}
    </Link>
  );
};

export default Navbar;