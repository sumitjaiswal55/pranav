const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { username, fullName, email, password } = req.body;

  try {
    // 1. Check karein ki user pehle se hai ya nahi
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }
    user = await User.findOne({ username });
    if (user) {
      return res.status(400).json({ message: 'Username is already taken' });
    }

    user = new User({
      username,
      fullName: fullName || '',
      email,
      passwordHash: password 
    });

    // 3. Password ko Hash karein
    const salt = await bcrypt.genSalt(10);
    user.passwordHash = await bcrypt.hash(password, salt);

    // 4. User ko DB mein save karein
    await user.save();

    // 5. Login Token (JWT) banayein
    const payload = {
      user: {
        id: user.id, // Mongoose '.id' use karta hai '_id' ki jagah
      },
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '3600s' } // 1 ghante mein expire
    );

    // 6. Token aur user data wapas bhejein
    res.status(201).json({
      token,
      user: {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
      },
    });



    

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const isMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    const payload = {
      user: {
        id: user.id,
      },
    };

    // 4. Token ko Sign karo
    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '3600s' } 
    );

    res.status(200).json({
      token,
      user: {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
      },
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});


module.exports = router;