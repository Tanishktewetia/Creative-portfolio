import React from 'react';
import resumePDF from '../assets/Tanishk_ Resume.pdf';

const Resume = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-portfolio-bg border border-portfolio-gold rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden relative animate-fade-in">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-portfolio-gold hover:text-white transition-colors duration-300 text-2xl font-bold z-20"
          aria-label="Close Resume"
        >
          ×
        </button>

        {/* Header */}
        <div className="border-b border-portfolio-gold border-opacity-30 py-4 px-8">
          <h1 className="text-3xl font-bold text-portfolio-gold">Resume</h1>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-70px)]">
          <div className="w-full h-full bg-gray-900 flex items-center justify-center p-4">
            <embed
              src={resumePDF}
              type="application/pdf"
              width="100%"
              height="800"
              className="rounded-lg border border-portfolio-gold border-opacity-30"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;