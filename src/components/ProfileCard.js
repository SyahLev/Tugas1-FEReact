import React from 'react';
import { Lightbulb, Rocket } from 'lucide-react';
import profileImg from '../assets/images/IMG_0220.jpg';

const ProfileCard = () => {
  // Fungsi untuk scroll halus ke bagian tertentu
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-blue-100 via-purple-50 to-pink-100 py-28 px-6 flex items-center justify-center">
      {/* Decorative Background Circles */}
      <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] bg-blue-300 rounded-full opacity-20 blur-3xl -translate-y-1/2"></div>
      <div className="absolute top-1/2 -right-40 w-[400px] h-[400px] bg-pink-300 rounded-full opacity-20 blur-3xl -translate-y-1/2"></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12 text-center md:text-left">
        
        {/* Text Section */}
        <div>
          <p className="text-sm text-gray-500 tracking-wide mb-1">Hi, I’m</p>
          <h1 className="text-5xl md:text-5xl font-extrabold text-gray-800 mb-3">
            Muhammad Syah Levi
          </h1>

          <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-500 text-white px-5 py-2 rounded-full text-sm font-medium shadow-md mb-5">
            UI/UX Designer & Web Developer
          </div>

          <p className="text-gray-600 leading-relaxed max-w-md mx-auto md:mx-0 mb-8">
            Membantu brand dan bisnis membangun produk digital yang impactful lewat desain yang kreatif, modern, dan user-centric.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            {/* Tombol scroll ke portfolio */}
            <button
              onClick={() => scrollToSection('portfolio')}
              className="bg-blue-600 text-white px-5 py-2.5 rounded-lg shadow-md hover:bg-blue-700 text-sm transition-transform transform hover:-translate-y-1"
            >
              Lihat Karya
            </button>

            {/* Tombol scroll ke contact/footer */}
            <button
              onClick={() => scrollToSection('contact')}
              className="border-2 border-blue-500 text-blue-600 px-5 py-2.5 rounded-lg hover:bg-blue-50 text-sm transition-transform transform hover:-translate-y-1"
            >
              Hubungi Saya
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="flex justify-center md:justify-end relative">
          <div className="relative">
            {/* Profile Image */}
            <div className="w-64 h-72 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-3xl overflow-hidden shadow-2xl transform rotate-3 mx-auto">
              <img
                src={profileImg} 
                alt="Muhammad Syah Levi"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Top Left Icon */}
            <div className="absolute -top-5 -left-5 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
              <Lightbulb className="w-6 h-6 text-blue-600" />
            </div>

            {/* Bottom Right Icon */}
            <div className="absolute -bottom-5 -right-5 w-14 h-14 bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl flex items-center justify-center shadow-md">
              <Rocket className="w-7 h-7 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
