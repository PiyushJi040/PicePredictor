import React, { useState } from 'react';
import Hero from './components/Hero';
import PriceForm from './components/PriceForm';
import Results from './components/Results';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [predictionResult, setPredictionResult] = useState(null);

  const handlePrediction = async (formData) => {
    // Simulate ML model prediction
    const basePrice = formData.originalPrice || 1000;
    const age = new Date().getFullYear() - formData.purchaseYear;
    const conditionMultiplier = {
      'excellent': 0.85,
      'good': 0.65,
      'fair': 0.45,
      'poor': 0.25
    }[formData.condition] || 0.5;
    
    const depreciation = Math.pow(0.9, age);
    const predictedPrice = Math.round(basePrice * depreciation * conditionMultiplier);
    
    setPredictionResult({
      ...formData,
      predictedPrice,
      confidence: 85 + Math.random() * 10,
      priceRange: {
        min: Math.round(predictedPrice * 0.9),
        max: Math.round(predictedPrice * 1.1)
      }
    });
    setCurrentPage('results');
  };

  const resetApp = () => {
    setCurrentPage('home');
    setPredictionResult(null);
  };

  return (
    <div className="App min-h-screen bg-black">
      {currentPage === 'home' && <Hero onGetStarted={() => setCurrentPage('form')} />}
      {currentPage === 'form' && <PriceForm onSubmit={handlePrediction} onBack={resetApp} />}
      {currentPage === 'results' && <Results data={predictionResult} onReset={resetApp} />}
    </div>
  );
}

export default App;
