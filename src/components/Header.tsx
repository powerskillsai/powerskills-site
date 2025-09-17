import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <img 
              src="/src/assets/powerskills.ai dark bez tła.png" 
              alt="PowerSkills.ai" 
              className="h-8 w-auto"
            />
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">Home</a>
            <a href="#services" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">Services</a>
            <a href="#courses" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">Courses</a>
            <a href="#about" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">About</a>
            <a href="#contact" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">Contact</a>
            <a href="/press" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">Press</a>
          </nav>

          <button
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">Home</a>
              <a href="#services" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">Services</a>
              <a href="#courses" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">Courses</a>
              <a href="#about" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">About</a>
              <a href="#contact" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">Contact</a>
              <a href="/press" className="text-gray-300 hover:text-brand-green transition-colors font-montserrat font-light">Press</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;