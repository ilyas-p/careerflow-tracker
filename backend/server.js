require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const jobRoutes = require('./routes/jobRoutes');

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON bodies
app.use('/api/jobs', jobRoutes);

// Basic Route
app.get('/', (req, res) => {
  res.json({ message: 'CareerFlow API is running!' });
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1); // Exit process with failure
  });