import { ArrowLeft, ArrowRight } from 'lucide-react';
import React, { useEffect, useState, useRef } from 'react';

const App = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  
  const data = [
    {
      id: 1,
      title: "Seamless Connectivity",
      description:
        "Stay connected anywhere with ultra-fast and reliable cloud sync across all your devices. Experience uninterrupted workflow with real-time synchronization.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=300&h=600&fit=crop&auto=format",
    },
    {
      id: 2,
      title: "Smart Notifications",
      description:
        "Get notified at the right time with AI-powered, context-aware smart alerts. Never miss important updates while staying focused on what matters most.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=600&fit=crop&auto=format",
    },
    {
      id: 3,
      title: "Personalized Dashboard",
      description:
        "Customize your dashboard and track the things that matter most to you. Create personalized widgets and organize your workspace efficiently.",
      image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=300&h=600&fit=crop&auto=format",
    },
    {
      id: 4,
      title: "Advanced Security",
      description:
        "Your data is safe with enterprise-grade encryption and biometric authentication. Multi-layered security ensures your information stays protected.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=600&fit=crop&auto=format",
    },
    {
      id: 5,
      title: "Intuitive Design",
      description:
        "A clean, minimal design that's easy to navigate — built for everyone. Enjoy a seamless user experience with thoughtfully crafted interfaces.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=600&fit=crop&auto=format",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Section becomes sticky when it reaches the top
      if (rect.top <= 0 && rect.bottom > viewportHeight) {
        setIsSticky(true);
        
        // Calculate scroll progress through the section
        const scrolledDistance = Math.abs(rect.top);
        const totalScrollableDistance = rect.height - viewportHeight;
        
        // Map scroll progress to feature index
        const progress = Math.min(scrolledDistance / totalScrollableDistance, 1);
        const newIndex = Math.floor(progress * data.length);
        const clampedIndex = Math.min(newIndex, data.length - 1);
        
        if (clampedIndex !== activeIndex) {
          setActiveIndex(clampedIndex);
        }
      } else {
        setIsSticky(false);
        // Reset to first item when not in sticky mode
        if (activeIndex !== 0) {
          setActiveIndex(0);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeIndex, data.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % data.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + data.length) % data.length);
  };

  return (
    <div className="w-full">
      {/* Spacer before section */}
      <div className="h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">Scroll down to see features</h2>
          <p className="text-gray-600 text-sm sm:text-base">Experience our scroll-triggered feature showcase</p>
        </div>
      </div>

      {/* Main features section */}
      <div className="h-[300vh] w-full" ref={sectionRef}>
        <div 
          ref={contentRef}
          className={`w-full transition-all duration-300 ${
            isSticky 
              ? 'fixed top-0 left-0 z-10' 
              : 'relative'
          } min-h-screen bg-white`}
        >
          <div className="min-h-screen flex items-center  justify-center p-4 sm:p-6 lg:p-8">
            <div className="w-full max-w-7xl">
              {/* Header */}
              <div className="text-center mb-6 sm:mb-8">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-2 sm:mb-4">
                  Powerful Features
                </h1>
                <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-2">
                  Discover the advanced capabilities that make our platform stand out
                </p>
              </div>

              {/* Main Content */}
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-center justify-center">
                
                {/* Left side - Content and Phone */}
                <div className="flex-1 max-w-2xl w-full">
                  <div className="flex gap-4 sm:gap-6 lg:gap-8 flex-col lg:flex-row items-center">
                    
                    {/* Phone mockup - shows first on mobile */}
                    <div className="flex-shrink-0 order-1 lg:order-2">
                      <div className="relative">
                        <div className="w-48 sm:w-56 lg:w-64 h-96 sm:h-[350px] lg:h-[520px] bg-gray-900 rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                          <div className="w-full h-full bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden relative">
                            {/* Phone notch */}
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-20 sm:w-28 lg:w-32 h-4 sm:h-5 lg:h-6 bg-black rounded-b-xl sm:rounded-b-2xl z-10"></div>
                            {/* Image */}
                            <img 
                              src={data[activeIndex].image} 
                              alt={data[activeIndex].title}
                              className="w-full  object-cover transition-all duration-700 ease-in-out"
                              key={activeIndex}
                            />
                            {/* Overlay gradient for better text readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Text content */}
                    <div className="flex-1 text-center lg:text-left space-y-4 sm:space-y-6 order-2 lg:order-1">
                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 transition-all duration-500">
                        {data[activeIndex].title}
                      </h2>
                      <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed transition-all duration-500">
                        {data[activeIndex].description}
                      </p>

                      {/* Navigation Arrows */}
                      <div className="flex justify-center lg:justify-start gap-3 sm:gap-4 pt-2 sm:pt-4">
                        <button
                          onClick={handlePrev}
                          className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white border-2 border-gray-200 rounded-full hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                          <ArrowLeft size={16} className="sm:w-5 sm:h-5 text-gray-600 hover:text-blue-500" />
                        </button>
                        <button
                          onClick={handleNext}
                          className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-white border-2 border-gray-200 rounded-full hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                          <ArrowRight size={16} className="sm:w-5 sm:h-5 text-gray-600 hover:text-blue-500" />
                        </button>
                      </div>
                    </div>
                    
                  </div>
                </div>

                {/* Right side - Feature list */}
                <div className="flex-shrink-0 w-full lg:w-80">
                  <div className=" rounded-xl sm:rounded-2xl p-4 sm:p-6 ">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">All Features</h3>
                    <div className="space-y-2 sm:space-y-3">
                      {data.map((item, index) => (
                        <div
                          key={item.id}
                          onClick={() => setActiveIndex(index)}
                          className={`flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg sm:rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                            activeIndex === index
                              ? 'border-blue-500 border-l-4 text-black shadow-lg scale-105'
                              : 'hover:bg-gray-50 border border-transparent  hover:shadow-md'
                          }`}
                        >
                           <span
                            className={`text-sm sm:text-base font-medium transition-colors duration-300 ${
                              activeIndex === index ? 'text-black' : 'text-gray-700'
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Progress indicator */}
                    <div className="flex flex-col mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-gray-200">
                      <div className="flex justify-between text-xs sm:text-sm text-gray-500 mb-2">
                        <span>Progress</span>
                        <span>{activeIndex + 1} of {data.length}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2">
                        <div 
                          className="bg-blue-500 h-1.5 sm:h-2 rounded-full transition-all duration-500"
                          style={{ width: `${((activeIndex + 1) / data.length) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile Feature Navigation Dots - Only show on very small screens */}
              <div className="sm:hidden mt-6 flex justify-center">
                <div className="flex gap-2">
                  {data.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      className={`w-2.5 h-2.5 rounded-full transition-all duration-300 transform ${
                        activeIndex === index ? 'bg-blue-500 scale-150' : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;


