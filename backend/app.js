const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config(); 
const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); 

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

const authRoutes = require('./routes/authRoute.js');
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} `);
});