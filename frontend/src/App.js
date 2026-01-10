import React, { useState, useRef, useEffect } from 'react';
import photoFrame from './assets/photoframe.png';
import slab from './assets/slab.png';
import resumeFrame from './assets/resumeframe.png';
import medalFrame from './assets/medalframe.png';
import iotImage from './assets/IOT.png';
import musicPlayer from './assets/musicplayer.png';
import desk from './assets/desk.png';
import instagramIcon from './assets/Instagramicon.png';
import linkedinIcon from './assets/linkdinicon.png';
import githubIcon from './assets/githubicon.png';
import apiBook from './assets/apibook.png';
import nextjsBook from './assets/nextjsbook.png';
import jsBook from './assets/jsbook.png';
import htmlBook from './assets/htmlbook.png';
import cssBook from './assets/cssbook.png';
import musicFile from './assets/music.mp3';
import AboutMe from './components/AboutMe';
import Resume from './components/Resume';
import Certificate from './components/Certificate';
import Projects from './components/Projects';

function App() {
  const [isMusicPlayerActive, setIsMusicPlayerActive] = useState(false);
  const [tooltip, setTooltip] = useState({ show: false, text: '', x: 0, y: 0 });
  const [isHoveringMusicPlayer, setIsHoveringMusicPlayer] = useState(false);
  const [isAboutMeOpen, setIsAboutMeOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const audioRef = useRef(null);

  // Initialize audio on component mount
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5; // Set volume to 50%
    }
  }, []);

  const toggleMusicPlayer = () => {
    const newState = !isMusicPlayerActive;
    setIsMusicPlayerActive(newState);
    
    if (audioRef.current) {
      if (newState) {
        // Start playing music
        audioRef.current.play().catch(error => {
          console.log('Audio play failed:', error);
        });
      } else {
        // Pause music
        audioRef.current.pause();
      }
    }
    
    // Update tooltip immediately if hovering over music player
    if (isHoveringMusicPlayer) {
      const newText = newState ? 'Stop Music' : 'Play Music';
      setTooltip(prev => ({
        ...prev,
        text: newText
      }));
    }
  };

  const showTooltip = (text, event) => {
    setTooltip({ 
      show: true, 
      text, 
      x: event.clientX, 
      y: event.clientY 
    });
  };

  const hideTooltip = () => {
    setTooltip({ show: false, text: '', x: 0, y: 0 });
  };

  const updateTooltipPosition = (event) => {
    if (tooltip.show) {
      setTooltip(prev => ({ 
        ...prev, 
        x: event.clientX, 
        y: event.clientY 
      }));
    }
  };
  return (
    <div className="bg-portfolio-bg min-h-screen text-white relative landscape:overflow-hidden portrait:overflow-auto">
      {/* Mouse-following Tooltip */}
      <div 
        className={`cursor-tooltip fixed pointer-events-none z-[9999] ${tooltip.show ? 'opacity-100 visible' : 'opacity-0 invisible'} text-portfolio-gold px-2 sm:px-4 py-1 sm:py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap border border-portfolio-gold backdrop-blur-sm`}
        style={{ 
          left: tooltip.x, 
          top: tooltip.y,
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95), rgba(42, 49, 59, 0.95))',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 20px rgba(204, 188, 159, 0.15)',
          transform: tooltip.show ? 'translate(-50%, -100%) scale(1) translateY(0px)' : 'translate(-50%, -100%) scale(0.8) translateY(-5px)',
          marginTop: '-10px',
          transition: 'opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), visibility 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
      >
        {tooltip.text}
      </div>

      {/* Desktop/Landscape Layout */}
      <div className="landscape:block portrait:hidden">
        <div className="relative w-full h-screen">
        {/* Photo Frame - Responsive positioning */}
        <div 
          className="fixed top-8 sm:top-12 left-4 sm:left-20 md:left-32 lg:left-40 z-10 cursor-pointer hover-swing origin-top transition-transform duration-300 ease-in-out"
          onMouseEnter={(e) => showTooltip('About Me', e)}
          onMouseMove={updateTooltipPosition}
          onMouseLeave={hideTooltip}
          onClick={() => setIsAboutMeOpen(true)}
        >
          <img src={photoFrame} alt="Creative portfolio frame" className="max-w-[60px] sm:max-w-[80px] md:max-w-[100px] h-auto object-contain" />
        </div>

        {/* Slab Image with Social Icons (Right side) - Responsive */}
        <div 
          className="fixed top-16 sm:top-20 md:top-24 right-4 sm:right-16 md:right-24 lg:right-32 z-10 cursor-pointer"
          onMouseEnter={(e) => showTooltip('Social Media Links', e)}
          onMouseMove={updateTooltipPosition}
          onMouseLeave={hideTooltip}
        >
          <img src={slab} alt="Portfolio slab" className="max-w-[120px] sm:max-w-[150px] md:max-w-[180px] h-auto object-contain" />
          
          {/* Social Icons - Responsive sizing */}
          <div className="absolute top-[-100%] left-[45%] -translate-x-1/2 -translate-y-1/2 flex gap-1 sm:gap-2 md:gap-3">
            <a 
              href="https://www.instagram.com/tanishk_tewetia/" 
              target="_blank"
              rel="noopener noreferrer"
            >
              <img 
                src={instagramIcon} 
                alt="Instagram" 
                className="w-4 sm:w-6 md:w-8 h-4 sm:h-6 md:h-8 object-contain cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 active:brightness-75"
                onMouseEnter={(e) => showTooltip('Follow on Instagram', e)}
                onMouseMove={updateTooltipPosition}
                onMouseLeave={hideTooltip}
              />
            </a>
            <a 
              href="https://www.linkedin.com/in/tanishk-chaudhary-233b50211/" 
              target="_blank"
              rel="noopener noreferrer"
            >
              <img 
                src={linkedinIcon} 
                alt="LinkedIn" 
                className="w-4 sm:w-6 md:w-8 h-4 sm:h-6 md:h-8 object-contain cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 active:brightness-75"
                onMouseEnter={(e) => showTooltip('Connect on LinkedIn', e)}
                onMouseMove={updateTooltipPosition}
                onMouseLeave={hideTooltip}
              />
            </a>
            <a 
              href="https://github.com/Tanishktewetia/" 
              target="_blank"
              rel="noopener noreferrer"
            >
              <img 
                src={githubIcon} 
                alt="GitHub" 
                className="w-4 sm:w-6 md:w-8 h-4 sm:h-6 md:h-8 object-contain cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 active:brightness-75"
                onMouseEnter={(e) => showTooltip('View GitHub Profile', e)}
                onMouseMove={updateTooltipPosition}
                onMouseLeave={hideTooltip}
              />
            </a>
          </div>
        </div>

        {/* Resume Frame - Responsive positioning */}
        <div 
          className="fixed top-32 sm:top-40 md:top-48 right-12 sm:right-32 md:right-48 lg:right-64 z-5 cursor-pointer hover-swing origin-top transition-transform duration-300 ease-in-out"
          onMouseEnter={(e) => showTooltip('Resume', e)}
          onMouseMove={updateTooltipPosition}
          onMouseLeave={hideTooltip}
          onClick={() => setIsResumeOpen(true)}
        >
          <img src={resumeFrame} alt="Resume frame" className="max-w-[80px] sm:max-w-[100px] md:max-w-[120px] h-auto object-contain" />
        </div>

        {/* Medal Frame - Responsive positioning */}
        <div 
          className="fixed top-32 sm:top-40 md:top-48 right-2 sm:right-8 md:right-16 lg:right-24 z-5 cursor-pointer hover-swing origin-top transition-transform duration-300 ease-in-out"
          onClick={() => setIsCertificateOpen(true)}
          onMouseEnter={(e) => showTooltip('View Achievements and Certifications', e)}
          onMouseMove={updateTooltipPosition}
          onMouseLeave={hideTooltip}
        >
          <img src={medalFrame} alt="Medal frame" className="max-w-[60px] sm:max-w-[75px] md:max-w-[90px] h-auto object-contain" />
        </div>

        {/* Hero Text - Responsive sizing and positioning */}
        <div className="fixed top-2 sm:top-4 md:top-1 left-1/2 -translate-x-1/2 text-center z-20 px-4">
          <h1 className="font-canva text-[28px] xs:text-[35px] sm:text-[45px] md:text-[60px] lg:text-[75px] xl:text-[90px] 2xl:text-[105px] font-bold text-portfolio-gold leading-tight m-0 tracking-tight" 
              style={{ textShadow: '2px 2px 0px #ccbc9f3a, 3px 3px 0px #ccbc9f2a, 4px 4px 0px #ccbc9f1a, 5px 5px 0px #ccbc9f0a' }}>
            CREATIVE<br />DEVELOPER
          </h1>
        </div>
      </div>

      {/* IOT Image - Responsive positioning and sizing */}
      <div 
        className="fixed bottom-0 left-1/2 -translate-x-1/2 z-5 cursor-pointer animate-pulse-custom"
        onMouseEnter={(e) => showTooltip('Currently working on an IoT project', e)}
        onMouseMove={updateTooltipPosition}
        onMouseLeave={hideTooltip}
      >
        <img src={iotImage} alt="IOT technology" className="max-w-[200px] sm:max-w-[250px] md:max-w-[300px] lg:max-w-[350px] h-auto object-contain" />
      </div>

      {/* Music Player - Responsive positioning and sizing */}
      <div 
        className={`music-player fixed bottom-1 sm:bottom-2 right-4 sm:right-16 md:right-24 lg:right-32 xl:right-36 z-5 cursor-pointer transition-all duration-300 ${isMusicPlayerActive ? 'active' : ''}`}
        onClick={toggleMusicPlayer}
        onMouseEnter={(e) => {
          setIsHoveringMusicPlayer(true);
          showTooltip(isMusicPlayerActive ? 'Stop Music' : 'Play Music', e);
        }}
        onMouseMove={updateTooltipPosition}
        onMouseLeave={() => {
          setIsHoveringMusicPlayer(false);
          hideTooltip();
        }}
      >
        <img src={musicPlayer} alt="Music player" className="max-w-[80px] sm:max-w-[100px] md:max-w-[120px] lg:max-w-[150px] h-auto object-contain transition-all duration-300" />
      </div>

      {/* Desk Image - Responsive positioning and sizing */}
      <div 
        className="desk-image fixed bottom-0 left-2 sm:left-8 md:left-12 lg:left-16 z-5 cursor-pointer transition-all duration-300"
        onClick={() => setIsProjectsOpen(true)}
        onMouseEnter={(e) => showTooltip('Projects', e)}
        onMouseMove={updateTooltipPosition}
        onMouseLeave={hideTooltip}
      >
        <img src={desk} alt="Desk setup" className="max-w-[150px] sm:max-w-[200px] md:max-w-[250px] lg:max-w-[300px] h-auto object-contain transition-all duration-300" />
      </div>

      {/* Slab Image (Left) - Responsive positioning and sizing */}
      <div className="fixed top-64 sm:top-72 md:top-80 lg:top-96 left-2 sm:left-8 md:left-16 lg:left-24 z-5">
        <img src={slab} alt="Portfolio slab left" className="max-w-[150px] sm:max-w-[180px] md:max-w-[220px] lg:max-w-[250px] h-auto object-contain" />
        
        {/* INDIVIDUAL BOOK CONTROLS - Responsive sizing and positioning */}
        
        {/* API Book - Individual Control - Responsive */}
        <div className="absolute top-[-60px] left-[12px] sm:top-[-70px] sm:left-[15px] md:top-[-85px] md:left-[18px] lg:top-[-98px] lg:left-[20px]">
          <img 
            src={apiBook} 
            alt="API Book" 
            className="w-[40px] sm:w-[50px] md:w-[60px] lg:w-[70px] h-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-110"
            onMouseEnter={(e) => showTooltip('API Development', e)}
            onMouseMove={updateTooltipPosition}
            onMouseLeave={hideTooltip}
          />
        </div>
        
        {/* Next.js Book - Individual Control - Responsive */}
        <div className="absolute top-[-59px] left-[54px] sm:top-[-69px] sm:left-[65px] md:top-[-84px] md:left-[78px] lg:top-[-97px] lg:left-[90px]">
          <img 
            src={nextjsBook} 
            alt="Next.js Book" 
            className="w-[20px] sm:w-[25px] md:w-[30px] lg:w-[35px] h-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-110"
            onMouseEnter={(e) => showTooltip('Next.js Framework', e)}
            onMouseMove={updateTooltipPosition}
            onMouseLeave={hideTooltip}
          />
        </div>
        
        {/* JavaScript Book - Individual Control - Responsive */}
        <div className="absolute top-[-57px] left-[76px] sm:top-[-67px] sm:left-[91px] md:top-[-81px] md:left-[109px] lg:top-[-94px] lg:left-[126px]">
          <img 
            src={jsBook} 
            alt="JavaScript Book" 
            className="w-[20px] sm:w-[25px] md:w-[30px] lg:w-[35px] h-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-110"
            onMouseEnter={(e) => showTooltip('JavaScript Programming', e)}
            onMouseMove={updateTooltipPosition}
            onMouseLeave={hideTooltip}
          />
        </div>
        
        {/* HTML Book - Individual Control - Responsive */}
        <div className="absolute top-[-25px] left-[97px] sm:top-[-30px] sm:left-[117px] md:top-[-36px] md:left-[140px] lg:top-[-42px] lg:left-[162px]">
          <img 
            src={htmlBook} 
            alt="HTML Book" 
            className="w-[20px] sm:w-[25px] md:w-[30px] lg:w-[35px] h-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-110"
            onMouseEnter={(e) => showTooltip('HTML Markup', e)}
            onMouseMove={updateTooltipPosition}
            onMouseLeave={hideTooltip}
          />
        </div>
        
        {/* CSS Book - Individual Control - Responsive */}
        <div className="absolute top-[-24px] left-[119px] sm:top-[-29px] sm:left-[143px] md:top-[-34px] md:left-[171px] lg:top-[-40px] lg:left-[198px]">
          <img 
            src={cssBook} 
            alt="CSS Book" 
            className="w-[20px] sm:w-[25px] md:w-[30px] lg:w-[35px] h-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-110"
            onMouseEnter={(e) => showTooltip('CSS Styling', e)}
            onMouseMove={updateTooltipPosition}
            onMouseLeave={hideTooltip}
          />
        </div>
      </div>
        </div>

      {/* Portrait/Vertical Scrolling Layout */}
      <div className="portrait:block landscape:hidden">
        <div className="flex flex-col items-center space-y-12 py-8 px-4 min-h-screen">
          
          {/* Hero Text - Top Section */}
          <div className="text-center mb-8">
            <h1 className="font-canva text-[40px] sm:text-[50px] font-bold text-portfolio-gold leading-tight m-0 tracking-tight" 
                style={{ textShadow: '3px 3px 0px #ccbc9f3a' }}>
              CREATIVE<br />DEVELOPER
            </h1>
          </div>

          {/* Both Slabs Side by Side - Social Media and Skills */}
          <div className="flex justify-center items-center gap-6 px-4">
            
            {/* Social Media Slab - Left Side */}
            <div 
              className="cursor-pointer relative flex flex-col items-center"
              onMouseEnter={(e) => showTooltip('Social Media Links', e)}
              onMouseMove={updateTooltipPosition}
              onMouseLeave={hideTooltip}
            >
              {/* Social Icons positioned above the slab - smaller and closer */}
              <div className="flex justify-center gap-1 mb-1">
                <img 
                  src={instagramIcon} 
                  alt="Instagram" 
                  className="w-6 h-6 object-contain cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 active:brightness-75"
                  onMouseEnter={(e) => showTooltip('Follow on Instagram', e)}
                  onMouseMove={updateTooltipPosition}
                  onMouseLeave={hideTooltip}
                />
                <img 
                  src={linkedinIcon} 
                  alt="LinkedIn" 
                  className="w-6 h-6 object-contain cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 active:brightness-75"
                  onMouseEnter={(e) => showTooltip('Connect on LinkedIn', e)}
                  onMouseMove={updateTooltipPosition}
                  onMouseLeave={hideTooltip}
                />
                <img 
                  src={githubIcon} 
                  alt="GitHub" 
                  className="w-6 h-6 object-contain cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 active:brightness-75"
                  onMouseEnter={(e) => showTooltip('View GitHub Profile', e)}
                  onMouseMove={updateTooltipPosition}
                  onMouseLeave={hideTooltip}
                />
              </div>
              {/* Reduced size slab */}
              <img src={slab} alt="Portfolio slab" className="max-w-[140px] h-auto object-contain" />
            </div>

            {/* Skills/Books Slab - Right Side */}
            <div className="text-center relative flex flex-col items-center mt-4">
              <div className="relative">
                {/* Reduced size slab for books */}
                <img src={slab} alt="Skills slab" className="max-w-[140px] h-auto object-contain mx-auto" />
                
                {/* Books positioned on the slab - smaller sizes, moved upward more */}
                <div className="absolute inset-0 flex justify-center items-center -translate-y-8">
                  <div className="flex gap-0.5 items-end">
                    <img 
                      src={apiBook} 
                      alt="API Book" 
                      className="w-[22px] h-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-110"
                      onMouseEnter={(e) => showTooltip('API Development', e)}
                      onMouseMove={updateTooltipPosition}
                      onMouseLeave={hideTooltip}
                    />
                    <img 
                      src={nextjsBook} 
                      alt="Next.js Book" 
                      className="w-[18px] h-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-110"
                      onMouseEnter={(e) => showTooltip('Next.js Framework', e)}
                      onMouseMove={updateTooltipPosition}
                      onMouseLeave={hideTooltip}
                    />
                    <img 
                      src={jsBook} 
                      alt="JavaScript Book" 
                      className="w-[18px] h-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-110"
                      onMouseEnter={(e) => showTooltip('JavaScript Programming', e)}
                      onMouseMove={updateTooltipPosition}
                      onMouseLeave={hideTooltip}
                    />
                    <img 
                      src={htmlBook} 
                      alt="HTML Book" 
                      className="w-[18px] h-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-110 translate-y-0"
                      onMouseEnter={(e) => showTooltip('HTML Markup', e)}
                      onMouseMove={updateTooltipPosition}
                      onMouseLeave={hideTooltip}
                    />
                    <img 
                      src={cssBook} 
                      alt="CSS Book" 
                      className="w-[18px] h-auto object-contain cursor-pointer transition-transform duration-200 hover:scale-110 translate-y-0"
                      onMouseEnter={(e) => showTooltip('CSS Styling', e)}
                      onMouseMove={updateTooltipPosition}
                      onMouseLeave={hideTooltip}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Desk with Frames Hanging Above - Like a Wall Setup */}
          <div className="relative flex flex-col items-center">
            {/* Frames Section - Hanging above the desk like on a wall */}
            <div className="flex justify-center items-center gap-6 px-4 mb-4">
              {/* Photo Frame - Left */}
              <div 
                className="cursor-pointer hover-swing origin-top transition-transform duration-300 ease-in-out"
                onMouseEnter={(e) => showTooltip('About Me', e)}
                onMouseMove={updateTooltipPosition}
                onMouseLeave={hideTooltip}
                onClick={() => setIsAboutMeOpen(true)}
              >
                <img src={photoFrame} alt="Creative portfolio frame" className="max-w-[80px] h-auto object-contain" />
              </div>

              {/* Resume Frame - Center */}
              <div 
                className="cursor-pointer hover-swing origin-top transition-transform duration-300 ease-in-out"
                onMouseEnter={(e) => showTooltip('Resume', e)}
                onMouseMove={updateTooltipPosition}
                onMouseLeave={hideTooltip}
                onClick={() => setIsResumeOpen(true)}
              >
                <img src={resumeFrame} alt="Resume frame" className="max-w-[80px] h-auto object-contain" />
              </div>

              {/* Medal Frame - Right */}
              <div 
                className="cursor-pointer hover-swing origin-top transition-transform duration-300 ease-in-out"
                onMouseEnter={(e) => showTooltip('View Achievements and Certifications', e)}
                onMouseMove={updateTooltipPosition}
                onMouseLeave={hideTooltip}
              >
                <img src={medalFrame} alt="Medal frame" className="max-w-[65px] h-auto object-contain" />
              </div>
            </div>

            {/* Projects and Music Player Section - Side by Side below frames */}
            <div className="flex justify-center items-end gap-4">
              {/* Projects Section */}
              <div 
                className="cursor-pointer transition-all duration-300"
                onMouseEnter={(e) => showTooltip('Projects', e)}
                onMouseMove={updateTooltipPosition}
                onMouseLeave={hideTooltip}
              >
                <img src={desk} alt="Desk setup" className="max-w-[200px] h-auto object-contain transition-all duration-300" />
              </div>

              {/* Music Player Section */}
              <div 
                className={`music-player cursor-pointer transition-all duration-300 ${isMusicPlayerActive ? 'active' : ''}`}
                onClick={toggleMusicPlayer}
                onMouseEnter={(e) => {
                  setIsHoveringMusicPlayer(true);
                  showTooltip(isMusicPlayerActive ? 'Stop Music' : 'Play Music', e);
                }}
                onMouseMove={updateTooltipPosition}
                onMouseLeave={() => {
                  setIsHoveringMusicPlayer(false);
                  hideTooltip();
                }}
              >
                <img src={musicPlayer} alt="Music player" className="max-w-[80px] h-auto object-contain transition-all duration-300" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* About Me Modal */}
      <AboutMe 
        isOpen={isAboutMeOpen} 
        onClose={() => setIsAboutMeOpen(false)} 
      />

      {/* Resume Modal */}
      <Resume 
        isOpen={isResumeOpen} 
        onClose={() => setIsResumeOpen(false)} 
      />

      {/* Certificate Modal */}
      <Certificate 
        isOpen={isCertificateOpen} 
        onClose={() => setIsCertificateOpen(false)} 
      />

      {/* Projects Modal */}
      <Projects 
        isOpen={isProjectsOpen} 
        onClose={() => setIsProjectsOpen(false)} 
      />

      {/* Audio Element */}
      <audio 
        ref={audioRef} 
        preload="auto"
        style={{ display: 'none' }}
      >
        <source src={musicFile} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
    </div>
  );
}

export default App;