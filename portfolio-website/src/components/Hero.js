import React from 'react';

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900"
    >
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
          Welcome to My <span className="text-blue-500">Portfolio</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Explore my creative works in music, editing, and various projects
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() =>
              document.getElementById('porto-muse')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            View My Work
          </button>
          <button
            onClick={() =>
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="px-8 py-3 bg-transparent border-2 border-blue-500 hover:bg-blue-500 text-white rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            See Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
