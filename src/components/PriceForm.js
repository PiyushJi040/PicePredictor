import React, { useState } from 'react';

const PriceForm = ({ onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    itemName: '',
    category: '',
    condition: 'good',
    purchaseYear: new Date().getFullYear() - 1,
    originalPrice: '',
    brand: '',
    description: '',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 30 }, (_, i) => currentYear - i);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-purple-900 text-white py-20 px-6">
      <div className="max-w-3xl mx-auto">
        <button onClick={onBack} className="mb-6 text-gray-400 hover:text-white transition">
          ← Back
        </button>
        
        <h2 className="text-4xl font-bold mb-8">Item Details</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white/5 backdrop-blur-sm p-8 rounded-xl border border-white/10">
            <label className="block mb-4">
              <span className="text-lg font-semibold mb-2 block">📸 Upload Photo</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label
                htmlFor="image-upload"
                className="cursor-pointer bg-purple-600/20 border-2 border-dashed border-purple-500/50 rounded-lg p-8 flex flex-col items-center justify-center hover:bg-purple-600/30 transition"
              >
                {imagePreview ? (
                  <img src={imagePreview} alt="Preview" className="max-h-48 rounded" />
                ) : (
                  <>
                    <div className="text-5xl mb-2">📷</div>
                    <span className="text-gray-300">Click to upload image</span>
                  </>
                )}
              </label>
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <label className="block">
                <span className="text-sm font-semibold mb-2 block">Item Name *</span>
                <input
                  type="text"
                  required
                  value={formData.itemName}
                  onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                  className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
                  placeholder="e.g., iPhone 12"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold mb-2 block">Category *</span>
                <select
                  required
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
                >
                  <option value="">Select category</option>
                  <option value="electronics">Electronics</option>
                  <option value="furniture">Furniture</option>
                  <option value="vehicles">Vehicles</option>
                  <option value="jewelry">Jewelry</option>
                  <option value="clothing">Clothing</option>
                  <option value="appliances">Appliances</option>
                  <option value="other">Other</option>
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-semibold mb-2 block">Condition *</span>
                <select
                  required
                  value={formData.condition}
                  onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                  className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
                >
                  <option value="excellent">Excellent - Like New</option>
                  <option value="good">Good - Minor Wear</option>
                  <option value="fair">Fair - Visible Wear</option>
                  <option value="poor">Poor - Heavy Wear</option>
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-semibold mb-2 block">Purchase Year *</span>
                <select
                  required
                  value={formData.purchaseYear}
                  onChange={(e) => setFormData({ ...formData, purchaseYear: parseInt(e.target.value) })}
                  className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
                >
                  {years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-semibold mb-2 block">Original Price ($)</span>
                <input
                  type="number"
                  value={formData.originalPrice}
                  onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                  className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
                  placeholder="Optional"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold mb-2 block">Brand</span>
                <input
                  type="text"
                  value={formData.brand}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                  className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
                  placeholder="Optional"
                />
              </label>
            </div>

            <label className="block mt-6">
              <span className="text-sm font-semibold mb-2 block">Additional Details</span>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full bg-black/30 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500 h-24"
                placeholder="Any additional information about the item..."
              />
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Get Price Prediction 🎯
          </button>
        </form>
      </div>
    </div>
  );
};

export default PriceForm;
