const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

// Mock Database
const products = {
  laptop: { name: "High-End Workstation", price: 2500, region: "Conflict Zone" },
  shirt: { name: "Cotton T-Shirt", price: 30, region: "Stable Zone" }
};

// Simple Sentiment Analyzer (no API)
function analyzeSentiment(text) {
  const negativeWords = ["war", "crisis", "conflict", "shortage", "closing", "escalates"];
  const positiveWords = ["growth", "peace", "record", "increase", "stable", "profit"];

  let score = 0;

  const words = text.toLowerCase().split(" ");

  words.forEach(word => {
    if (negativeWords.includes(word)) score -= 0.2;
    if (positiveWords.includes(word)) score += 0.2;
  });

  return score;
}

app.get('/api/analyze/:item', (req, res) => {
  const item = req.params.item;
  const product = products[item];

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  // Simulated News
  const newsHeadline = item === "laptop"
    ? "War escalates in chip manufacturing hub, factories closing down"
    : "Textile market sees record growth and stable production";

  // Local sentiment analysis
  const sentimentScore = analyzeSentiment(newsHeadline);

  const isUrgent = sentimentScore < -0.3 && product.region === "Conflict Zone";

  res.json({
    ...product,
    newsHeadline,
    sentimentScore,
    isUrgent,
    recommendation: isUrgent
      ? "BUY NOW: Prices likely to spike"
      : "PRICE STABLE: Buy at leisure"
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));