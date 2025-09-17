import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen bg-gray-900 overflow-hidden">
      {/* Dot Pattern Background - inspired by brand */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="grid grid-cols-20 gap-3 w-[800px] h-[600px]">
            {Array.from({ length: 400 }).map((_, i) => {
              const size = Math.random() > 0.7 ? 'w-3 h-3' : Math.random() > 0.4 ? 'w-2 h-2' : 'w-1 h-1';
              const opacity = Math.random() * 0.8 + 0.2;
              return (
                <div
                  key={i}
                  className={`${size} bg-brand-green rounded-full animate-pulse`}
                  style={{
                    animationDelay: `${Math.random() * 3}s`,
                    opacity: opacity
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-anton text-white mb-8 tracking-tight uppercase">
            power
            <span className="text-brand-green">skills</span>
            <span className="text-brand-green/60">.ai</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-12 font-montserrat font-light leading-relaxed">
            Transforming professionals through cutting-edge AI education.<br />
            Master the skills that define tomorrow's workforce.
          </p>
          
          <div className="flex justify-center">
            <a 
              href="#courses"
              className="bg-brand-green hover:bg-brand-green-dark text-white px-8 py-4 rounded-lg font-montserrat font-medium flex items-center justify-center space-x-3 transition-all transform hover:scale-105 shadow-lg shadow-brand-green/25"
            >
              <span>Explore Training Programs</span>
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;