const express = require('express');
const app = express(); // make instance of express app

app.get('/', (req, res) => {
  res.send('Hello, World!'); // send response to client
});

app.get('/about', (req, res) => {
  res.send('About Page');
});


app.listen(4000, () => { // start server on port 4000
  console.log('Server is running on port 4000');
});