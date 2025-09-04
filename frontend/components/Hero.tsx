
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}
      ></div>
      <div className="absolute inset-0 bg-gray-900 bg-opacity-70 z-10"></div>
      <div className="relative z-20 container mx-auto px-6 text-white">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-down">
          Elevating Institutes in the <span className="text-cyan-400">Digital Age</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8 animate-fade-in-up">
          HVS Media Agency: Your dedicated partner for complete online marketing and digital presence, founded by Harsh Vardhan Sharma.
        </p>
        <a
          href="#contact"
          className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105 animate-fade-in-up"
        >
          Get a Free Consultation
        </a>
      </div>
    </section>
  );
};

export default Hero;
