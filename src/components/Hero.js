import React from 'react';

const Hero = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 text-white flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-6 bg-black/30 backdrop-blur-md">
        <h1 className="text-xl font-bold tracking-wider">💰 PricePredictor</h1>
      </header>
      
      <main className="flex-1 flex flex-col justify-center items-center px-6 pt-20">
        <div className="max-w-4xl text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              Know Your Item's
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                True Value
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
              Upload a photo, share details, and get AI-powered price predictions instantly
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
              <div className="text-4xl mb-3">📸</div>
              <h3 className="text-lg font-semibold mb-2">Upload Photo</h3>
              <p className="text-sm text-gray-400">Take or upload a clear image of your item</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
              <div className="text-4xl mb-3">📝</div>
              <h3 className="text-lg font-semibold mb-2">Add Details</h3>
              <p className="text-sm text-gray-400">Condition, purchase year, and more</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="text-lg font-semibold mb-2">Get Price</h3>
              <p className="text-sm text-gray-400">Instant AI-powered valuation</p>
            </div>
          </div>

          <button 
            onClick={onGetStarted}
            className="mt-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-12 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Get Started →
          </button>
        </div>
      </main>
    </div>
  );
};

export default Hero;
