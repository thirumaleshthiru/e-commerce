import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';

const Logo = () => (
  <div className="text-xl font-bold text-black   px-3 py-1">
    E-Commerce
  </div>
);

function CustomNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const publicLinks = [
    { to: "/products", label: "Products" }
  ];

  const authenticatedNavLinks = [
    ...publicLinks,
    { to: "/dashboard", label: "Dashboard" }
  ];

  const unauthenticatedNavLinks = [
    ...publicLinks,
    { to: "/register", label: "Register" },
    { to: "/login", label: "Login" }
  ];

  const currentNavLinks = isAuthenticated ? authenticatedNavLinks : unauthenticatedNavLinks;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/'); // Navigate to home after logout
  };

  const closeMobileMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ease-in-out border-b border-black ${
        scrolled ? 'bg-white shadow-sm' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
             <Link 
              to="/"
              className="flex-shrink-0 group hover:opacity-80 transition-opacity"
            >
              <Logo />
            </Link>

             <div className="hidden md:flex items-center space-x-1">
              <div className="flex space-x-1">
                {currentNavLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `text-black hover:bg-gray-100 px-4 py-2 text-sm font-medium transition-all duration-300   ${
                        isActive ? 'bg-gray-100 border-black' : ''
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                
          
                {isAuthenticated && (
                  <button
                    onClick={handleLogout}
                    className="bg-black text-white hover:bg-gray-800 px-4 py-2 text-sm font-medium transition-all duration-300"
                  >
                    Logout
                  </button>
                )}
              </div>
            </div>
 
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden p-2 text-black hover:bg-gray-100 transition-all duration-300  "
            >
              <span className="sr-only">Open menu</span>
              <div className="w-5 h-5 flex flex-col justify-center items-center">
                <span className="block w-4 h-0.5 bg-black mb-1"></span>
                <span className="block w-4 h-0.5 bg-black mb-1"></span>
                <span className="block w-4 h-0.5 bg-black"></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

 
      <div className={`fixed inset-0 z-50 md:hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ease-in-out"
          onClick={() => setIsOpen(false)}
        />

         <div className={`fixed inset-y-0 right-0 w-72 bg-white   transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
  
          <div className="p-4 flex justify-between items-center  ">
            <span className="font-bold text-black">MENU</span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 text-black hover:bg-gray-100 transition-all duration-300  "
            >
              <span className="sr-only">Close menu</span>
              <div className="w-5 h-5 flex items-center justify-center">
                <span className="block w-4 h-0.5 bg-black transform rotate-45 absolute"></span>
                <span className="block w-4 h-0.5 bg-black transform -rotate-45 absolute"></span>
              </div>
            </button>
          </div>

          {/* Mobile Menu Links */}
          <div className="p-4">
            <div className="space-y-2">
              {currentNavLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `block w-full text-left py-3 px-4 text-base font-medium text-black hover:bg-gray-100 border border-transparent hover:border-black transition-all duration-300 ${
                      isActive ? 'bg-gray-100 border-black' : ''
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              
              {/* Mobile Logout button for authenticated users */}
              {isAuthenticated && (
                <button
                  onClick={handleLogout}
                  className="block w-full text-left py-3 px-4 text-base font-medium bg-black text-white hover:bg-gray-800 transition-all duration-300 mt-4"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CustomNavbar;