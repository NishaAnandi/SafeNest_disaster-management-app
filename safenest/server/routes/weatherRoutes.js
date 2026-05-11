const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const apiKey = process.env.OPENWEATHER_API_KEY;
    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const response = await axios.get(url);
    
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Weather data unavailable" });
  }
});

module.exports = router;