const mongoose = require('mongoose');

const connectDB = async () => {
  console.log('Connecting with URI:', process.env.MONGO_URI); // Debug
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB error:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;