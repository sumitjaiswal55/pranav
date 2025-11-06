const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); // .env file ko load karne ke liye

const app = express();

// Middlewares
app.use(cors()); // CORS ko enable karein
app.use(express.json()); // Request se JSON data padhne ke liye

const URI = process.env.MONGO_URI;
mongoose.connect(URI)
  .then(() => {
    console.log('MongoDB database connected!');
  })
  .catch((err) => {
    console.log('DB Connection error:', err);
  });

app.get('/', (req, res) => {
  res.send('Backend server chal raha hai!');
});

const quoteRoutes = require('./routes/quoteRoute.js');
app.use('/api/quotes', quoteRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} `);
});