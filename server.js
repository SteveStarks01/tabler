const express = require('express');
const path = require('path');

const app = express();
const port = 8080;

// Serve static files from the 'preview/dist' directory
app.use(express.static(path.join(__dirname, 'preview', 'dist')));

// API endpoint for employee data
app.get('/api/employees', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'data', 'employees.json'));
});

// All other GET requests not handled before will return the index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'preview', 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Backend server is running on http://localhost:${port}`);
});
