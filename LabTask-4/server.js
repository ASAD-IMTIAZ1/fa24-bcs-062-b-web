const express = require('express');

const app = express();
const port = 3000;

const products = [
  { id: 1, name: 'Wireless Mouse', price: 29.99 },
  { id: 2, name: 'Mechanical Keyboard', price: 89.99 },
  { id: 3, name: 'USB-C Hub', price: 49.99 },
  { id: 4, name: 'Noise-Cancelling Headphones', price: 149.99 },
  { id: 5, name: 'Portable Monitor', price: 199.99 }
];

app.use((request, response, next) => {
  response.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/api/products', (request, response) => {
  response.status(200).json(products);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
