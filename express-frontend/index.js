// index.js (frontend)

const express = require('express');

const app = express();

// K8s backend service URL
const BACKEND_URL =
  process.env.BACKEND_URL || 'http://express-backend-service:3000/';

app.get('/', async (req, res) => {
  try {
    const response = await fetch(BACKEND_URL);   // await is inside async fn
    const text = await response.text();
    res.send(`Frontend received response from backend: ${text}`);
  } catch (err) {
    const response = await fetch('http://express-backend-service:3000/');
    res.status(500).send('Error calling backend');
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Frontend listening on port ${port}`);
});


