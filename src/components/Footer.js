import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin } from 'lucide-react';
import profileImg from '../assets/images/IMG_0220.jpg';

const Footer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      alert('Terima kasih! Pesan Anda telah terkirim.');
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert('Mohon lengkapi semua field.');
    }
  };

  return (
    <div id="contact" className="min-h-screen bg-white flex flex-col overflow-hidden">
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="max-w-5xl w-full relative">
          {/* Main Card with Gradient */}
          <div className="bg-gradient-to-r from-blue-100 via-white to-blue-100 rounded-3xl shadow-2xl p-8 md:p-12 relative">
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-gray-800 mb-8">
                Tertarik<br />Kolaborasi?
              </h2>
              <p className="text-gray-600 text-sm mb-10 max-w-xs leading-relaxed">
                Yuk, diskusikan project impianmu.<br />
                Saya siap membantu mewujudkan<br />
                produk digital yang impactful<br />
                buat bisnismu!
              </p>

              <div className="space-y-4 max-w-sm">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-blue-500" />
                  <span className="text-gray-700">muhammadsyahlevi@gmail.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-green-500" />
                  <span className="text-gray-700">0858-0601-0538</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-red-500" />
                  <span className="text-gray-700">Gresik, Indonesia</span>
                </div>
              </div>
            </div>

            {/* Form Card - Off-side on desktop, stacked on mobile */}
            <div
              className="
                w-full
                md:w-[560px]
                bg-white rounded-2xl shadow-2xl p-6 md:p-8
                md:absolute md:top-1/2 md:-translate-y-1/2
                md:-right-12 lg:-right-16
                transition-transform
              "
            >
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Nama"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm w-full"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm w-full"
                  />
                </div>
                <textarea
                  placeholder="Pesan"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows="4"
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none text-sm"
                ></textarea>
                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-xl hover:shadow-lg transition font-medium flex items-center justify-center space-x-2"
                >
                  <span>Kirim Pesan</span>
                  <span>🚀</span>
                </button>
              </div>
            </div>
            {/* End Form Card */}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-6 px-8 mt-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Profil Footer */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-500">
              <img
                src={profileImg}
                alt="Profile Footer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-semibold text-gray-800">Muhammad Syah Levi</span>
          </div>

          {/* Link Navigasi */}
          <div className="flex space-x-8 text-sm text-gray-500">
            <a href="#about" className="hover:text-blue-500 transition">About</a>
            <a href="#skills" className="hover:text-blue-500 transition">Skills</a>
            <a href="#portfolio" className="hover:text-blue-500 transition">Portfolio</a>
            <a href="#contact" className="hover:text-blue-500 transition">Contact</a>
          </div>

          {/* Icon Sosial */}
          <div className="flex space-x-4">
            <Instagram className="w-5 h-5 text-blue-400 hover:text-pink-500 cursor-pointer transition" />
            <Linkedin className="w-5 h-5 text-blue-400 hover:text-blue-600 cursor-pointer transition" />
          </div>
        </div>

        <div className="text-center mt-6 text-gray-400 text-xs">
          © 2025 Muhammad Syah Levi. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Footer;
