import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Search, User, Home } from 'lucide-react';


const Header = ({ currentPage, setCurrentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { id: 'home', name: 'Home', icon: <Home size={16} className="inline-block mr-1" /> },
    { id: 'about', name: 'About Us' },
    { id: 'services', name: 'Services' },
    { id: 'eDetail', name: 'ServiceDetail' },  
    { id: 'contact', name: 'Contact' }
     
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-900 text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <span>Enterprise Solutions & Digital Transformation by Bandy & Moot</span>
          <div className="flex items-center space-x-4">
            <span className="flex items-center"><User size={12} className="mr-1" /> My Account</span>
            <span className="flex items-center"><Phone size={12} className="mr-1" /> Customer Service</span>
            <span>My Cart: 0 Items | Total $0.00</span>
          </div>
        </div>
      </div>

      <header className={`fixed w-full top-8 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-xl' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">B&M</span>
              </div>
              <div>
                <h1 className={`text-xl font-bold ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                  Bandy & Moot
                </h1>
                <p className={`text-xs ${isScrolled ? 'text-gray-600' : 'text-blue-200'}`}>
                  30+ YEARS INNOVATION
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:block">
              <div className="flex items-center space-x-8">
                {navigation.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentPage(item.id)}
                    className={`text-sm font-medium transition-colors hover:text-blue-400 ${
                      isScrolled ? 'text-gray-700' : 'text-white'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage('contact')}
                  className="bg-blue-500 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-600 transition-colors"
                >
                  GET QUOTE
                </button>
              </div>
            </nav>

            {/* Search & Mobile */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                <Search size={16} className="text-white/70 mr-2" />
                <input
                  type="text"
                  placeholder="Search services..."
                  className="bg-transparent text-white placeholder-white/70 text-sm focus:outline-none w-32"
                />
              </div>
              
              <button 
                className="lg:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className={`${isScrolled ? 'text-gray-700' : 'text-white'}`} size={24} />
                ) : (
                  <Menu className={`${isScrolled ? 'text-gray-700' : 'text-white'}`} size={24} />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-white/95 backdrop-blur-md rounded-lg mt-2 p-4">
              <div className="space-y-3">
                {navigation.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    {item.name}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setCurrentPage('contact');
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors"
                >
                  GET QUOTE
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;