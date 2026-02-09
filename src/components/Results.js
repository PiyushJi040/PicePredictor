import React from 'react';

const Results = ({ data, onReset }) => {
  if (!data) return null;

  const { itemName, category, condition, purchaseYear, brand, predictedPrice, confidence, priceRange } = data;
  const age = new Date().getFullYear() - purchaseYear;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 text-white py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-5xl font-bold mb-4">Price Prediction Ready</h2>
          <p className="text-xl text-gray-300">Based on AI analysis of your item</p>
        </div>

        <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Item Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Name:</span>
                  <span className="font-semibold">{itemName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Category:</span>
                  <span className="font-semibold capitalize">{category}</span>
                </div>
                {brand && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Brand:</span>
                    <span className="font-semibold">{brand}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-400">Condition:</span>
                  <span className="font-semibold capitalize">{condition}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Age:</span>
                  <span className="font-semibold">{age} year{age !== 1 ? 's' : ''}</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-6 rounded-lg border border-purple-500/30">
              <h3 className="text-2xl font-semibold mb-4">Predicted Value</h3>
              <div className="text-center">
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                  ${predictedPrice.toLocaleString()}
                </div>
                <div className="text-sm text-gray-300 mb-4">
                  Range: ${priceRange.min.toLocaleString()} - ${priceRange.max.toLocaleString()}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                      style={{ width: `${confidence}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold">{Math.round(confidence)}%</span>
                </div>
                <p className="text-xs text-gray-400 mt-2">Confidence Score</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 text-center">
            <div className="text-3xl mb-2">📊</div>
            <h4 className="font-semibold mb-1">Market Analysis</h4>
            <p className="text-sm text-gray-400">Based on current trends</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 text-center">
            <div className="text-3xl mb-2">🤖</div>
            <h4 className="font-semibold mb-1">AI Powered</h4>
            <p className="text-sm text-gray-400">Machine learning model</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 text-center">
            <div className="text-3xl mb-2">⚡</div>
            <h4 className="font-semibold mb-1">Instant Results</h4>
            <p className="text-sm text-gray-400">Real-time prediction</p>
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={onReset}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Predict Another Item
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
