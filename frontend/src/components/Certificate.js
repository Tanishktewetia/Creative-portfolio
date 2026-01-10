import React from 'react';

const Certificate = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const certificates = [
    {
      id: 1,
      title: 'Full Stack Web Development',
      issuer: 'Udemy',
      date: 'March 2024',
      description: 'Mastered MERN stack development with React, Node.js, Express, and MongoDB',
      color: 'from-blue-600 to-blue-400'
    },
    {
      id: 2,
      title: 'React.js Mastery',
      issuer: 'Coursera',
      date: 'January 2024',
      description: 'Advanced React concepts including hooks, context API, and performance optimization',
      color: 'from-purple-600 to-purple-400'
    },
    {
      id: 3,
      title: 'JavaScript Advanced Concepts',
      issuer: 'LinkedIn Learning',
      date: 'November 2023',
      description: 'Deep dive into JavaScript ES6+, async/await, and functional programming',
      color: 'from-yellow-600 to-yellow-400'
    },
    {
      id: 4,
      title: 'UI/UX Design Fundamentals',
      issuer: 'Google Design',
      date: 'August 2023',
      description: 'User-centered design principles, wireframing, and prototyping',
      color: 'from-pink-600 to-pink-400'
    },
    {
      id: 5,
      title: 'Database Design & SQL',
      issuer: 'DataCamp',
      date: 'June 2023',
      description: 'Master SQL, database normalization, and query optimization',
      color: 'from-green-600 to-green-400'
    },
    {
      id: 6,
      title: 'Web Performance Optimization',
      issuer: 'Frontend Masters',
      date: 'April 2023',
      description: 'Loading optimization, caching strategies, and performance monitoring',
      color: 'from-indigo-600 to-indigo-400'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-portfolio-bg border border-portfolio-gold rounded-lg max-w-6xl w-full max-h-[90vh] overflow-hidden relative animate-fade-in">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-portfolio-gold hover:text-white transition-colors duration-300 text-2xl font-bold z-20"
          aria-label="Close Certificates"
        >
          ×
        </button>

        {/* Header */}
        <div className="border-b border-portfolio-gold border-opacity-30 py-6 px-8">
          <h1 className="text-3xl font-bold text-portfolio-gold">Certificates & Achievements</h1>
          <p className="text-gray-300 text-sm mt-2">Professional certifications and completed courses</p>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-100px)] p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="group relative overflow-hidden rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl cursor-pointer"
              >
                {/* Certificate Card Background */}
                <div className={`bg-gradient-to-br ${cert.color} p-6 rounded-lg h-full flex flex-col justify-between min-h-80 relative overflow-hidden`}>
                  
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white bg-opacity-10 rounded-full -mr-20 -mt-20 transition-all duration-300 group-hover:scale-150"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white bg-opacity-10 rounded-full -ml-16 -mb-16"></div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon/Badge */}
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                      <span className="text-white text-lg">✓</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{cert.title}</h3>
                    
                    {/* Issuer */}
                    <p className="text-white text-opacity-90 font-medium text-sm mb-3">{cert.issuer}</p>
                  </div>

                  {/* Footer Info */}
                  <div className="relative z-10 space-y-3">
                    {/* Description */}
                    <p className="text-white text-opacity-80 text-xs leading-relaxed">{cert.description}</p>
                    
                    {/* Date */}
                    <div className="flex items-center justify-between pt-3 border-t border-white border-opacity-20">
                      <span className="text-white text-opacity-70 text-xs">{cert.date}</span>
                      <span className="text-white text-opacity-70 hover:text-opacity-100 transition-all">→</span>
                    </div>
                  </div>
                </div>

                {/* Shine Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300 -skew-x-12 translate-x-full group-hover:translate-x-0 pointer-events-none"></div>
              </div>
            ))}
          </div>

          {/* Footer Section */}
          <div className="mt-12 p-6 bg-portfolio-gold bg-opacity-5 rounded-lg border border-portfolio-gold border-opacity-20">
            <h3 className="text-portfolio-gold font-semibold mb-2">Continuous Learning</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              I'm committed to continuous professional development and stay updated with the latest technologies. Currently exploring advanced topics in cloud architecture, DevOps, and AI/ML applications in web development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;
