import React from 'react';
import { FaLinkedinIn, FaTwitter } from 'react-icons/fa'; // Requires react-icons
import map from "../assets/map.png";
const Footer = () => {
  const sections = [
    {
      title: 'Products',
      links: ['Delta', 'Sigma', 'Zeta', 'Alpha', 'Acumen'],
    },
    {
      title: 'Resources',
      links: ['Help', 'Training Videos', 'Webinars', 'Request a Demo', 'Create Surveys', 'Quiz Maker'],
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Team', 'Contact Us'],
    },
  ];

  return (
    <footer className="bg-[#1a1a1a] text-gray-400 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand/Location Section */}
          <div className="flex flex-col items-center md:items-start justify-center">
            <div className="relative">
                <img src={map} alt="Map showing San Francisco location" className="w-40 h-auto object-cover rounded-sm shadow-sm" />
              <div className="absolute inset-0 flex items-center justify-center  text-[8px] font-bold text-white text-center px-2 leading-tight">
                Made with lots of ❤️ in San Francisco
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-bold mb-6 text-lg">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="hover:text-[#00bcd4] transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs">Copyright 2022 Circle. All rights reserved.</p>
          
          <div className="flex items-center gap-4">
            <a href="#" className="bg-white text-[#1a1a1a] p-2 rounded-full hover:bg-[#00bcd4] hover:text-white transition-all">
              <FaLinkedinIn size={14} />
            </a>
            <a href="#" className="bg-white text-[#1a1a1a] p-2 rounded-full hover:bg-[#00bcd4] hover:text-white transition-all">
              <FaTwitter size={14} />
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <span className="text-gray-700">|</span>
            <a href="#" className="hover:text-white">Data & Security</a>
            <span className="text-gray-700">|</span>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <span className="text-gray-700">|</span>
            <a href="#" className="hover:text-white">Data & Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;