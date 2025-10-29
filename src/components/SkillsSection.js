import React from "react";
import { ExternalLink } from "lucide-react";
import { Figma, Code, Globe, Layout } from "lucide-react";

const SkillsSection = () => {
  const skills = [
    {
      icon: <Figma className="w-8 h-8 text-purple-600" />,
      name: "Figma",
      desc: "UI Design • Prototyping",
    },
    {
      icon: <Code className="w-8 h-8 text-yellow-500" />,
      name: "JavaScript",
      desc: "Front-end Development",
    },
    {
      icon: <Globe className="w-8 h-8 text-cyan-600" />,
      name: "React",
      desc: "Web Apps & SPA",
    },
    {
      icon: <Layout className="w-8 h-8 text-orange-500" />,
      name: "HTML & CSS",
      desc: "Responsive Design",
    },
  ];

  const portfolioItems = [
    {
      title: "GoFinance App",
      desc: "Aplikasi manajemen keuangan dengan desain intuitif dan modern.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      tag: "Mobile App",
    },
    {
      title: "EduSmart Landing Page",
      desc: "Landing page interaktif untuk platform edukasi modern.",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
      tag: "Website",
    },
    {
      title: "DataHub Dashboard",
      desc: "Dashboard analitik dengan visualisasi data profesional.",
      image:
        "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=400&h=300&fit=crop",
      tag: "Dashboard",
    },
  ];

  const testimonials = [
    {
      name: "Citra Nadya",
      role: "Product Manager, Fintech",
      text: "Arie sangat membantu dalam merancang antarmuka yang clean dan user-friendly. Komunikasi dan delivery selalu tepat waktu!",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
      name: "Rama Putra",
      role: "CEO, StartupHub",
      text: "Desain landing page yang dibuat Arie sangat modern dan efektif meningkatkan konversi produk kami.",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
  ];

  return (
    <div className="bg-gray-50 py-24">
      {/* === SKILLS SECTION === */}
      <section id="skills" className="max-w-6xl mx-auto px-4 mb-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-3">Keahlian</h2>
          <p className="text-gray-600">
            Saya menguasai berbagai tools dan teknologi untuk membangun produk
            digital yang modern.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition text-center"
            >
              <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
                {skill.icon}
              </div>
              <h3 className="font-semibold text-gray-800 text-lg mb-1">
                {skill.name}
              </h3>
              <p className="text-gray-500 text-sm">{skill.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* === PORTFOLIO SECTION === */}
      <section id="portfolio" className="max-w-6xl mx-auto px-4 mb-24">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-3">
            Portfolio Pilihan
          </h2>
          <p className="text-gray-600">
            Beberapa project terbaik yang pernah saya kerjakan untuk klien lokal
            maupun internasional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition"
            >
              <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-80"
                />
                <span className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-medium text-gray-700">
                  {item.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-gray-800 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
                <button className="text-blue-500 text-sm flex items-center space-x-2 hover:text-blue-600 transition">
                  <span>Lihat Detail</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === TESTIMONIALS SECTION === */}
      <section id="testimonials" className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-3">
            Testimoni Klien
          </h2>
          <p className="text-gray-600">
            Apa kata mereka yang pernah bekerja sama dengan saya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition"
            >
              <div className="flex items-center space-x-4 mb-5">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover shadow"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-gray-600 italic leading-relaxed">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SkillsSection;
