const express = require('express');
const router = express.Router();
const Quote = require('../models/quoteModel');
const User = require('../models/userModel'); // User model ki bhi zaroorat padegi

// GET /api/quotes - Saare quotes fetch karna
router.get('/', async (req, res) => {
  try {
    const quotes = await Quote.find()
      .populate('createdBy', 'username fullName')
      .sort({ createdAt: -1 });
    res.json(quotes);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// GET /api/quotes/random - Ek random quote fetch karna
router.get('/random', async (req, res) => {
  try {
    const count = await Quote.countDocuments();
    const random = Math.floor(Math.random() * count);
    const quote = await Quote.findOne().skip(random).populate('createdBy', 'username fullName');
    res.json(quote);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// GET /api/quotes/:id - Ek single quote ID se fetch karna
router.get('/:id', async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id).populate('createdBy', 'username fullName');
    if (!quote) {
      return res.status(404).json({ message: 'Quote not found' });
    }
    res.json(quote);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// POST /api/quotes - Naya quote banana
router.post('/', async (req, res) => {
  try {
    const testUser = await User.findOne({ username: 'testuser' });
    if (!testUser) {
      return res.status(400).json({ message: 'Pehle seed.js script chalaayein' });
    }

    const newQuote = new Quote({
      text: req.body.text,
      author: req.body.author,
      createdBy: testUser._id, 
    });
    
    const savedQuote = await newQuote.save();
    res.status(201).json(savedQuote);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// PUT /api/quotes/:id - Quote update karna
router.put('/:id', async (req, res) => {
  try {
    // TODO: Yahaan check karna hoga ki user owner hai ya nahi
    const updatedQuote = await Quote.findByIdAndUpdate(
      req.params.id,
      { text: req.body.text, author: req.body.author },
      { new: true } // Ye updated document return karega
    );
    if (!updatedQuote) {
      return res.status(404).json({ message: 'Quote not found' });
    }
    res.json(updatedQuote);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// DELETE /api/quotes/:id - Quote delete karna
router.delete('/:id', async (req, res) => {
  try {
    // TODO: Yahaan check karna hoga ki user owner hai ya nahi
    const deletedQuote = await Quote.findByIdAndDelete(req.params.id);
    if (!deletedQuote) {
      return res.status(404).json({ message: 'Quote not found' });
    }
    res.json({ message: 'Quote deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// --- Like Routes ---

// POST /api/quotes/:id/like - Quote like karna
router.post('/:id/like', async (req, res) => {
  try {
    const testUser = await User.findOne({ username: 'testuser' });
    const quote = await Quote.findById(req.params.id);

    // $addToSet: Sirf tab add karo agar pehle se nahi hai
    quote.likes.addToSet(testUser._id);
    await quote.save();
    res.json(quote);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// DELETE /api/quotes/:id/like - Quote unlike karna
router.delete('/:id/like', async (req, res) => {
  try {
    const testUser = await User.findOne({ username: 'testuser' });
    const quote = await Quote.findById(req.params.id);

    // $pull: Array se is ID ko hata do
    quote.likes.pull(testUser._id);
    await quote.save();
    res.json(quote);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// --- Favorite Routes ---

// POST /api/quotes/:id/favorite - Quote ko favorite karna
router.post('/:id/favorite', async (req, res) => {
  try {
    const testUser = await User.findOne({ username: 'testuser' });
    const quote = await Quote.findById(req.params.id);

    quote.favoritedBy.addToSet(testUser._id);
    await quote.save();
    res.json(quote);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// DELETE /api/quotes/:id/favorite - Quote ko unfavorite karna
router.delete('/:id/favorite', async (req, res) => {
  try {
    const testUser = await User.findOne({ username: 'testuser' });
    const quote = await Quote.findById(req.params.id);

    quote.favoritedBy.pull(testUser._id);
    await quote.save();
    res.json(quote);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;