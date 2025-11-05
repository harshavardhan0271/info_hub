const express = require('express');
const axios = require('axios');
const router = express.Router();

// Weather API - Using OpenWeatherMap (free tier)
router.get('/weather', async (req, res) => {
  try {
    const { city = 'Hyderabad' } = req.query;
    
    // Mock data for demo (replace with real API key)
    const mockWeather = {
      temperature: Math.floor(Math.random() * 35) + 10,
      description: ['Sunny', 'Cloudy', 'Partly Cloudy', 'Rainy'][Math.floor(Math.random() * 4)],
      city: city,
      humidity: Math.floor(Math.random() * 50) + 30,
      windSpeed: Math.floor(Math.random() * 20) + 5
    };
    
    // For real API (uncomment and add your API key):
    /*
    const API_KEY = 'your_openweather_api_key';
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    const weatherData = response.data;
    */
    
    res.json({
      success: true,
      data: mockWeather
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching weather data',
      error: error.message
    });
  }
});

// Currency Conversion API
router.get('/convert', async (req, res) => {
  try {
    const { amount = 1, from = 'INR', to = 'USD' } = req.query;
    const amountNum = parseFloat(amount);
    
    if (isNaN(amountNum) || amountNum <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid amount'
      });
    }
    
    // Mock exchange rates (replace with real API)
    const rates = {
      'INR-USD': 0.012,
      'INR-EUR': 0.011,
      'USD-INR': 83.33,
      'EUR-INR': 89.50
    };
    
    const rateKey = `${from}-${to}`;
    const rate = rates[rateKey] || 1;
    const convertedAmount = (amountNum * rate).toFixed(2);
    
    res.json({
      success: true,
      data: {
        from,
        to,
        amount: amountNum,
        convertedAmount: parseFloat(convertedAmount),
        rate: rate
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error converting currency',
      error: error.message
    });
  }
});

// Motivational Quotes API
router.get('/quote', async (req, res) => {
  try {
    // Mock motivational quotes
    const quotes = [
      {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
      },
      {
        text: "Innovation distinguishes between a leader and a follower.",
        author: "Steve Jobs"
      },
      {
        text: "Your time is limited, don't waste it living someone else's life.",
        author: "Steve Jobs"
      },
      {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
      },
      {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill"
      },
      {
        text: "The way to get started is to quit talking and begin doing.",
        author: "Walt Disney"
      }
    ];
    
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    res.json({
      success: true,
      data: randomQuote
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching quote',
      error: error.message
    });
  }
});

module.exports = router;