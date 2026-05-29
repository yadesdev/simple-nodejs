
const express = require('express');

const app = express();

const PORT = process.env.PORT || 3000;

// Main Route
app.get('/', (req, res) => {
  res.send('🚀 Simple Backend Running Successfully');
});

// Health Check Route
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date(),
    message: 'Server is healthy ✅'
  });
});

// Deployment Check Route
app.get('/deploy-check', (req, res) => {
  res.json({
    deployment: 'SUCCESS',
    server: 'ONLINE',
    node_version: process.version,
    environment: process.env.NODE_ENV || 'development'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
