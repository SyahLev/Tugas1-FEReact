import React from 'react';
import ProfileCard from '../components/ProfileCard';
import AboutSection from '../components/AboutSection';
import SkillsSection from '../components/SkillsSection';
// import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <ProfileCard />
      <AboutSection />
      <SkillsSection />
      {/* <Footer /> */}
    </div>
  );
};

export default Home;
