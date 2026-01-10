import React, { useState } from 'react';

const Projects = ({ isOpen, onClose }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  if (!isOpen) return null;

  const projects = [
    {
      id: 1,
      title: 'SoleSwapper',
      subtitle: 'Sneaker Marketplace',
      description: 'Trade limited edition sneakers with real-time chat and secure payments.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      features: ['User Authentication', 'Real-time Chat', 'Payment Integration', 'Verification System'],
      color: 'from-red-600 to-red-500',
      icon: '👟'
    },
    {
      id: 2,
      title: 'Cop-Drop',
      subtitle: 'Drop Notification Platform',
      description: 'Never miss limited edition drops with automated notifications.',
      tech: ['Next.js', 'Express', 'MySQL', 'Twilio'],
      features: ['SMS Alerts', 'Pre-order System', 'Real-time Inventory', 'Analytics'],
      color: 'from-purple-600 to-purple-500',
      icon: '🎁'
    },
    {
      id: 3,
      title: 'Mindful Connect',
      subtitle: 'Mental Health Community',
      description: 'Connect with communities and access mental wellness resources.',
      tech: ['React', 'Node.js', 'MongoDB', 'Redux'],
      features: ['Support Groups', 'Expert Resources', 'Mood Tracking', 'Forums'],
      color: 'from-green-600 to-green-500',
      icon: '🧠'
    },
    {
      id: 4,
      title: 'EcoSphere',
      subtitle: 'Sustainability Tracker',
      description: 'Monitor and reduce your carbon footprint with data visualization.',
      tech: ['React', 'Express', 'Chart.js', 'MongoDB'],
      features: ['Carbon Calculator', 'Goal Tracking', 'Leaderboard', 'Impact Reports'],
      color: 'from-emerald-600 to-emerald-500',
      icon: '🌍'
    },
    {
      id: 5,
      title: 'FingerPays',
      subtitle: 'Biometric Payments',
      description: 'Secure payments with biometric authentication and blockchain security.',
      tech: ['React Native', 'Node.js', 'PostgreSQL', 'WebAuthn'],
      features: ['Biometric Auth', 'Multi-device', 'Transfers', 'Fraud Detection'],
      color: 'from-indigo-600 to-indigo-500',
      icon: '🔐'
    },
    {
      id: 6,
      title: 'DevHub',
      subtitle: 'Developer Platform',
      description: 'Share code, learn best practices, and collaborate with developers.',
      tech: ['Next.js', 'Tailwind', 'MongoDB', 'GitHub API'],
      features: ['Code Snippets', 'Tutorials', 'Collaboration', 'Reviews'],
      color: 'from-yellow-600 to-yellow-500',
      icon: '💻'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-portfolio-bg border border-portfolio-gold rounded-lg w-full max-w-5xl max-h-[90vh] overflow-hidden relative animate-fade-in flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-portfolio-gold hover:text-white transition-colors duration-300 text-2xl font-bold z-20 bg-portfolio-bg bg-opacity-70 rounded-full w-9 h-9 flex items-center justify-center"
          aria-label="Close Projects"
        >
          ×
        </button>

        {selectedProject ? (
          // Detailed Project View
          <div className="overflow-y-auto flex-1 flex flex-col">
            {/* Header */}
            <div className={`bg-gradient-to-r ${selectedProject.color} p-6 sm:p-8 relative overflow-hidden flex-shrink-0`}>
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white rounded-full -mr-20 -mt-20"></div>
              </div>
              <div className="relative z-10">
                <div className="text-4xl sm:text-5xl mb-3">{selectedProject.icon}</div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">{selectedProject.title}</h2>
                <p className="text-white text-opacity-80 text-sm">{selectedProject.subtitle}</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8 space-y-6 flex-1 overflow-y-auto">
              
              {/* Description */}
              <div>
                <h3 className="text-lg font-bold text-portfolio-gold mb-2">About</h3>
                <p className="text-gray-300 text-sm sm:text-base">{selectedProject.description}</p>
              </div>

              {/* Features */}
              <div>
                <h3 className="text-lg font-bold text-portfolio-gold mb-3">Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedProject.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-2 bg-portfolio-gold bg-opacity-5 rounded border border-portfolio-gold border-opacity-20">
                      <span className="text-portfolio-gold text-sm">✓</span>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="text-lg font-bold text-portfolio-gold mb-3">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech, idx) => (
                    <span key={idx} className="bg-portfolio-gold bg-opacity-20 text-portfolio-gold px-3 py-1 rounded-full text-xs sm:text-sm font-medium hover:bg-opacity-30 transition-all">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex gap-3 p-6 sm:p-8 border-t border-portfolio-gold border-opacity-20 flex-shrink-0 flex-wrap">
              <button className="flex-1 min-w-[100px] px-4 py-2 bg-portfolio-gold text-portfolio-bg font-semibold text-sm rounded hover:bg-opacity-80 transition-all">
                View Live
              </button>
              <button className="flex-1 min-w-[100px] px-4 py-2 bg-portfolio-gold bg-opacity-20 text-portfolio-gold font-semibold text-sm rounded hover:bg-opacity-30 transition-all">
                View Code
              </button>
              <button 
                onClick={() => setSelectedProject(null)}
                className="flex-1 min-w-[100px] px-4 py-2 bg-portfolio-gold bg-opacity-10 text-portfolio-gold font-semibold text-sm rounded hover:bg-opacity-20 transition-all"
              >
                Back
              </button>
            </div>
          </div>
        ) : (
          // Projects Grid View
          <div className="overflow-y-auto flex-1 flex flex-col">
            {/* Header */}
            <div className="border-b border-portfolio-gold border-opacity-30 p-6 sm:p-8 flex-shrink-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-portfolio-gold">Projects</h1>
              <p className="text-gray-400 text-sm mt-1">Innovative solutions & creative ideas</p>
            </div>

            {/* Projects Grid */}
            <div className="p-4 sm:p-6 flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className={`bg-gradient-to-br ${project.color} p-4 sm:p-5 rounded-lg cursor-pointer group transition-all duration-300 transform hover:scale-105 hover:shadow-xl relative overflow-hidden min-h-64 sm:min-h-72 flex flex-col justify-between`}
                  >
                    {/* Background Decoration */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-white rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-300"></div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10">
                      <div className="text-3xl sm:text-4xl mb-2 transition-transform group-hover:scale-110 duration-300">{project.icon}</div>
                      <h3 className="text-lg sm:text-xl font-bold text-white line-clamp-1">{project.title}</h3>
                      <p className="text-white text-opacity-80 text-xs sm:text-sm line-clamp-1">{project.subtitle}</p>
                    </div>

                    {/* Description & Tech */}
                    <div className="relative z-10 space-y-3 pt-3 border-t border-white border-opacity-20">
                      <p className="text-white text-opacity-80 text-xs sm:text-sm line-clamp-2">{project.description}</p>
                      <div className="flex flex-wrap gap-1">
                        {project.tech.slice(0, 2).map((t, idx) => (
                          <span key={idx} className="text-xs bg-white bg-opacity-20 text-white px-2 py-0.5 rounded">
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 2 && (
                          <span className="text-xs bg-white bg-opacity-20 text-white px-2 py-0.5 rounded">
                            +{project.tech.length - 2}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-xs text-white text-opacity-60">Click to explore</span>
                        <span className="text-white text-opacity-70 group-hover:text-opacity-100 transition-all">→</span>
                      </div>
                    </div>

                    {/* Shine Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300 -skew-x-12 translate-x-full group-hover:translate-x-0 pointer-events-none"></div>
                  </div>
                ))}
              </div>

              {/* Footer Info */}
              <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-portfolio-gold bg-opacity-5 rounded-lg border border-portfolio-gold border-opacity-20 text-center">
                <p className="text-portfolio-gold font-semibold text-sm mb-1">🚀 More Projects Coming</p>
                <p className="text-gray-400 text-xs">Building innovative solutions daily</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;
