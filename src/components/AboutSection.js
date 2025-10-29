import React from "react";
import { MessageSquare } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="bg-[#f7f8fc] py-24 px-6">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-lg p-10 md:p-14 flex flex-col md:flex-row items-center gap-12">
        
        {/* Bagian Kiri: Avatar */}
        <div className="flex justify-center items-center w-full md:w-1/3">
          <div className="relative flex items-center justify-center">
            {/* Lingkaran luar */}
            <div className="w-52 h-52 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full flex items-center justify-center">
              {/* Lingkaran dalam */}
              <div className="w-40 h-40 bg-gradient-to-br from-blue-300 to-purple-300 rounded-full flex items-center justify-center shadow-inner">
                <svg
                  className="w-20 h-20 text-blue-600 opacity-90"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zM4 20c0-2.67 5.33-4 8-4s8 1.33 8 4v1H4v-1z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Bagian Kanan: Deskripsi */}
        <div className="w-full md:w-2/3 text-center md:text-left">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Tentang Saya
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Saya adalah seorang{" "}
            <span className="font-semibold text-gray-800">
              UI/UX Designer & Web Developer
            </span>{" "}
            berdomisili di Jakarta dengan pengalaman lebih dari 5 tahun di
            industri kreatif. Passion saya adalah menciptakan solusi digital
            yang tidak hanya indah secara visual, tapi juga mudah digunakan dan
            berdampak positif bagi pengguna.
          </p>

          {/* Skill List */}
          <div className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-4 mb-8">
            {[
              "Problem Solver",
              "Team Player",
              "Fast Learner",
              "Kreatif & Adaptif",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 text-sm text-gray-700"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-blue-500"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-7.364 7.364a1 1 0 01-1.414 0L3.293 9.414a1 1 0 111.414-1.414L8 11.293l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Tombol Konsultasi Gratis */}
          <div className="flex justify-start">
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition-all text-sm font-semibold flex items-center justify-start space-x-2">
              <div className="bg-white/20 rounded-md p-1">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <span>Konsultasi Gratis</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
