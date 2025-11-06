const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Apne models ko import karein
const User = require('./models/userModel');
const Quote = require('./models/quoteModel');

// Database connection string
const DB_URI = process.env.MONGO_URI;

const seedDatabase = async () => {
  try {
    // 1. Database se connect karein
    await mongoose.connect(DB_URI);
    console.log('Seed script ke liye DB connect ho gaya...');

    // 2. Purana data saaf karein
    await User.deleteMany({});
    await Quote.deleteMany({});
    console.log('Purana data delete kar diya.');

    // --- User Data Add Karein ---
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash('123456', salt); // Password '123456' set kar rahe hain

    const user1 = new User({
      username: 'testuser',
      fullName: 'Test User',
      passwordHash: passwordHash, // Hashed password
    });

    const savedUser = await user1.save();
    console.log('Test User ban gaya:', savedUser.username);

    // --- Quotes Data Add Karein ---
    const quote1 = new Quote({
      text: 'Yeh MERN stack se pehla quote hai!',
      author: 'Developer',
      createdBy: savedUser._id, // User ki ID se link kiya
    });

    const quote2 = new Quote({
      text: 'Testing ke liye ek aur quote.',
      author: 'Test User',
      createdBy: savedUser._id, // User ki ID se link kiya
    });

    await quote1.save();
    await quote2.save();
    console.log('Test Quotes add ho gaye.');

    console.log('Seed script safalta se poora hua!');
  } catch (error) {
    console.error('Seed script mein error:', error);
  } finally {
    // 3. Connection band karein
    await mongoose.connection.close();
    console.log('DB connection band kar diya.');
  }
};

// Script ko run karein
seedDatabase();