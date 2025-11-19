const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    message: "Hello from Dockerized Node.js app!",
    env: process.env.NODE_ENV || 'development'
  });
});

app.get('/health', (req, res) => {
  res.send('ok');
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
