import React from 'react';
import { Mail, Phone, MapPin, Twitter, Linkedin, Github, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Team', href: '#about' },
      { name: 'Press', href: '/press' }
    ],
    services: [
      { name: 'AI Training', href: '#services' },
      { name: 'Corporate Programs', href: '#services' },
      { name: 'Consulting', href: '#services' },
      { name: 'Certification', href: '#courses' }
    ],
    resources: [
      { name: 'Training Programs', href: '#courses' }
    ],
    support: [
      { name: 'Contact Us', href: '#contact' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Youtube, href: '#', label: 'YouTube' }
  ];

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <img 
                src="/src/assets/powerskills.ai dark bez tła.png" 
                alt="PowerSkills.ai" 
                className="h-8 w-auto"
              />
            </div>
            <p className="text-gray-400 mb-8 max-w-md font-montserrat font-light leading-relaxed">
              Empowering professionals worldwide with cutting-edge AI education and training programs.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-4 w-4 text-brand-green" />
                <span className="font-montserrat font-light">kontakt@powerskills.ai</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-4 w-4 text-brand-green" />
                <span className="font-montserrat font-light">+48 123 456 789</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="h-4 w-4 text-brand-green" />
                <span className="font-montserrat font-light">Szczecin, Poland</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          <div>
            <h3 className="text-white font-anton mb-6 text-lg uppercase">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-brand-green transition-colors font-montserrat font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-anton mb-6 text-lg uppercase">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-brand-green transition-colors font-montserrat font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-anton mb-6 text-lg uppercase">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-brand-green transition-colors font-montserrat font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-anton mb-6 text-lg uppercase">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-brand-green transition-colors font-montserrat font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="border-t border-gray-800 mt-12 pt-12">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            <div className="mb-8 lg:mb-0">
              <h3 className="text-white font-anton mb-2 text-lg uppercase">Stay Updated</h3>
              <p className="text-gray-400 font-montserrat font-light">Get the latest AI insights and course updates.</p>
            </div>
            <div className="flex w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 lg:w-64 px-4 py-3 bg-gray-800/60 border border-gray-700/50 rounded-l-xl text-white placeholder-gray-400 focus:outline-none focus:border-brand-green/50 font-montserrat font-light"
              />
              <button className="bg-brand-green hover:bg-brand-green-dark text-white px-6 py-3 rounded-r-xl font-montserrat font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0 font-montserrat font-light">
            © {currentYear} PowerSkills.ai. All rights reserved.
          </p>
          
          <div className="flex space-x-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                aria-label={social.label}
                className="text-gray-400 hover:text-brand-green transition-colors"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;