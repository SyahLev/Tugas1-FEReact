import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import profileImg from '../assets/images/IMG_0220.jpg'; // ✅ Import gambar lokal

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Profil dan Nama */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500">
              <img 
                src={profileImg} 
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-semibold text-gray-800 text-lg">
              Muhammad Syah Levi
            </span>
          </div>

          {/* Menu Navigasi */}
          <div className="hidden md:flex space-x-8">
            <a href="#about" className="text-gray-600 hover:text-blue-500 transition">About</a>
            <a href="#skills" className="text-gray-600 hover:text-blue-500 transition">Skills</a>
            <a href="#portfolio" className="text-gray-600 hover:text-blue-500 transition">Portfolio</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-500 transition">Contact</a>
          </div>

          {/* Icon Sosial */}
          <div className="flex space-x-4">
            <Instagram className="w-5 h-5 text-gray-600 hover:text-pink-500 cursor-pointer transition" />
            <Linkedin className="w-5 h-5 text-gray-600 hover:text-blue-600 cursor-pointer transition" />
            <Mail className="w-5 h-5 text-gray-600 hover:text-red-500 cursor-pointer transition" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
