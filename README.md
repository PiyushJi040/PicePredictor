# 💰 PricePredictor - AI-Powered Item Valuation

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A modern web application that predicts the resale value of items using AI/ML algorithms. Upload photos, provide item details, and receive instant price predictions with confidence scores.

## 🌟 Features

- 📸 **Photo Upload** - Upload clear images of your items with instant preview
- 📝 **Detailed Form** - Comprehensive form capturing:
  - Item name and category
  - Current condition (Excellent, Good, Fair, Poor)
  - Purchase year
  - Original price (optional)
  - Brand and additional details
- 🤖 **AI Prediction** - ML-based price prediction algorithm
- 🎯 **Confidence Score** - Reliability metrics for predictions
- 💰 **Price Range** - Min-max valuation estimates
- ⚡ **Instant Results** - Real-time predictions
- 📱 **Responsive Design** - Works on all devices

## 🚀 Demo

**Live Demo:** [https://piyushji040.github.io/PicePredictor](https://piyushji040.github.io/PicePredictor)

## 📸 Screenshots

### Home Page
Clean, modern landing page explaining the app's purpose

### Price Form
Comprehensive form for item details with photo upload

### Results Page
Detailed price prediction with confidence score and range

## 🛠️ Tech Stack

- **Frontend:** React 19
- **Styling:** Tailwind CSS
- **ML Model:** Placeholder (ready for integration)
- **Deployment:** GitHub Pages

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/PiyushJi040/PicePredictor.git

# Navigate to project directory
cd PicePredictor

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

## 🏗️ Build

```bash
# Create production build
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.js          # Landing page component
│   ├── PriceForm.js     # Item details form with photo upload
│   └── Results.js       # Prediction results display
├── App.js               # Main app logic and state management
├── index.js             # Entry point
└── index.css            # Global styles with Tailwind
```

## 🤖 ML Model Integration

The current implementation uses a simulated ML model. To integrate a real ML model:

### Current Algorithm
```javascript
const basePrice = formData.originalPrice || 1000;
const age = new Date().getFullYear() - formData.purchaseYear;
const conditionMultiplier = {
  'excellent': 0.85,
  'good': 0.65,
  'fair': 0.45,
  'poor': 0.25
}[formData.condition];

const depreciation = Math.pow(0.9, age);
const predictedPrice = basePrice * depreciation * conditionMultiplier;
```

### Integration Steps
1. Replace prediction logic in `App.js` `handlePrediction` function
2. Add API endpoint for model inference
3. Include image processing for photo analysis
4. Implement proper feature extraction from form data

### Example API Integration
```javascript
const handlePrediction = async (formData) => {
  const response = await fetch('/api/predict', {
    method: 'POST',
    body: JSON.stringify(formData),
    headers: { 'Content-Type': 'application/json' }
  });
  const result = await response.json();
  setPredictionResult(result);
};
```

## 🎯 How It Works

1. **Upload Photo** - Take or upload a clear image of your item
2. **Add Details** - Fill in comprehensive information:
   - Item name and category (Electronics, Furniture, Vehicles, etc.)
   - Current condition rating
   - Purchase year
   - Original price (optional but improves accuracy)
   - Brand and additional notes
3. **Get Prediction** - Receive AI-powered price estimate with:
   - Predicted resale value
   - Price range (min-max)
   - Confidence score
   - Market insights

## 🔮 Future Enhancements

- [ ] Real ML model integration with TensorFlow.js
- [ ] Image analysis using computer vision
- [ ] Historical price data visualization
- [ ] User authentication and prediction history
- [ ] Market trend analysis and insights
- [ ] Export predictions as PDF
- [ ] Multi-language support
- [ ] Mobile app version
- [ ] Comparison with similar items
- [ ] Price alerts and notifications

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Piyush Jaiswal**

- GitHub: [@PiyushJi040](https://github.com/PiyushJi040)
- LinkedIn: [Piyush Jaiswal](https://www.linkedin.com/in/piyush-jaiswal-1625b6253)

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Unsplash for placeholder images
- Open source community

## 📞 Support

If you have any questions or need help, please open an issue or contact me directly.

---

⭐ Star this repo if you find it helpful!
