import React from 'react';

const AboutMe = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-portfolio-bg border border-portfolio-gold rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto relative animate-fade-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-portfolio-gold hover:text-white transition-colors duration-300 text-2xl font-bold z-10"
          aria-label="Close About Me"
        >
          ×
        </button>

        {/* Header */}
        <div className="text-center py-8 px-6 border-b border-portfolio-gold border-opacity-30">
          <h1 className="font-canva text-4xl md:text-5xl font-bold text-portfolio-gold mb-2 animate-slide-down">
            About Me
          </h1>
          <div className="w-24 h-1 bg-portfolio-gold mx-auto rounded-full animate-expand"></div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-12 space-y-10">
          
          {/* Introduction Section */}
          <div className="animate-fade-in-up delay-300">
            <h2 className="text-2xl font-semibold text-portfolio-gold mb-4 tracking-wide">Hello</h2>
            <p className="text-gray-300 text-lg leading-relaxed font-light">
              Hi, I'm <span className="text-portfolio-gold font-semibold">Tanishk</span>, a B.Tech student in Computer Science and Engineering at SRM Institute of Science and Technology. I'm passionate about technology—especially web development, software design, and building practical solutions that make everyday life simpler and smarter.
            </p>
          </div>

          {/* Development Passion Section */}
          <div className="animate-fade-in-up delay-500">
            <h2 className="text-2xl font-semibold text-portfolio-gold mb-4 tracking-wide">Turning Ideas Into Reality</h2>
            <p className="text-gray-300 text-lg leading-relaxed font-light">
              I love turning ideas into working digital experiences. Whether it's a functional website, a unique interface, or a useful application, I enjoy the entire process of bringing concepts to life through code and design. I constantly strive to improve my skills and stay updated with the latest trends in technology.
            </p>
          </div>

          {/* Learning Philosophy Section */}
          <div className="animate-fade-in-up delay-700">
            <h2 className="text-2xl font-semibold text-portfolio-gold mb-4 tracking-wide">Learning by Doing</h2>
            <p className="text-gray-300 text-lg leading-relaxed font-light mb-4">
              I believe in learning by doing, and every project I work on teaches me something new. My aim is to grow as a developer and contribute to building things that matter.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed font-light">
              Whether it's understanding new frameworks, exploring design patterns, or solving complex problems, I embrace each challenge as an opportunity to expand my knowledge and refine my craft.
            </p>
          </div>

          {/* Call to Action Section */}
          <div className="animate-fade-in-up delay-900">
            <h2 className="text-2xl font-semibold text-portfolio-gold mb-4 tracking-wide">Let's Build Together</h2>
            <p className="text-gray-300 text-lg leading-relaxed font-light">
              Thanks for visiting my portfolio! I'm excited to collaborate and create meaningful digital solutions. Let's build something amazing together.
            </p>
          </div>

          {/* Closing Quote */}
          <div className="text-center py-8 animate-fade-in-up delay-1100">
            <div className="max-w-2xl mx-auto">
              <blockquote className="text-lg text-portfolio-gold font-light border-l-4 border-portfolio-gold pl-6 italic">
                Passionate about technology, dedicated to learning, and committed to building what matters.
              </blockquote>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-8 pt-6 animate-fade-in-up delay-1300">
            <a
              href="https://www.linkedin.com/in/tanishk-chaudhary-233b50211/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-portfolio-gold hover:text-white transition-colors duration-300 font-semibold text-sm tracking-wide hover:underline"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/Tanishktewetia/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-portfolio-gold hover:text-white transition-colors duration-300 font-semibold text-sm tracking-wide hover:underline"
            >
              GitHub
            </a>
            <a
              href="https://www.instagram.com/tanishk_tewetia/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-portfolio-gold hover:text-white transition-colors duration-300 font-semibold text-sm tracking-wide hover:underline"
            >
              Instagram
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutMe;