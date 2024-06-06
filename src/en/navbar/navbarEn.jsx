import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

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
    <nav className="bg-white shadow-lg z-50 fixed w-full">
      <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between h-28">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            {/* Mobile menu button */}
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              onClick={toggleMenu}
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
          <div className="flex-1 flex items-center justify-center sm:items-stretch">
            <div className="flex-shrink-0 mr-10">
              <img className="h-20 w-auto" src="/icon/jb-oceanic-services-ocese.png" alt="Remar" /> {/* Reemplaza "logo.png" con el path del logo */}
            </div>
            <div className="hidden sm:flex sm:ml-6 items-center justify-center">
              <div className="flex space-x-4">
                {/* Navigation Links */}
                <NavLink to="/home-es" activeClassName="text-red-600" className="hover:text-red-800 px-3 py-2 rounded-md text-sm font-medium">Inicio</NavLink>
                <NavLink to="/nosotros" activeClassName="text-gray-600" className="hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium">Nosotros</NavLink>
                <NavLink to="/lineas-negocios" activeClassName="text-gray-600" className="hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium">Líneas de Negocios</NavLink>
                <NavLink to="/trabaja-con-nosotros" activeClassName="text-gray-600" className="hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium">Trabaja con Nosotros</NavLink>
                <NavLink to="/contacto" activeClassName="text-gray-600" className="hover:text-gray-800 px-3 py-2 rounded-md text-sm font-medium">Contacto</NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu, show/hide based on menu state. */}
      {isOpen && (
        <div className="sm:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <NavLink to="/" activeClassName="text-red-600" className="hover:text-red-800 block px-3 py-2 rounded-md text-sm font-medium">Inicio</NavLink>
            <NavLink to="/nosotros" activeClassName="text-gray-600" className="hover:text-gray-800 block px-3 py-2 rounded-md text-sm font-medium">Nosotros</NavLink>
            <NavLink to="/lineas-negocios" activeClassName="text-gray-600" className="hover:text-gray-800 block px-3 py-2 rounded-md text-sm font-medium">Líneas de Negocios</NavLink>
            <NavLink to="/trabaja-con-nosotros" activeClassName="text-gray-600" className="hover:text-gray-800 block px-3 py-2 rounded-md text-sm font-medium">Trabaja con Nosotros</NavLink>
            <NavLink to="/contacto" activeClassName="text-gray-600" className="hover:text-gray-800 block px-3 py-2 rounded-md text-sm font-medium">Contacto</NavLink>
            <button
              type="button"
              className="w-full text-left text-gray-700 hover:text-gray-900 block px-3 py-2 rounded-md text-base font-medium"
              onClick={toggleMenu}
            >
              Cerrar
            </button>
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