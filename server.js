const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const menu = [
  { id: 1, name: 'Rosetti Truffle Pizza', category: 'Pizza', price: 18, rating: 4.9, image: 'https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=85', description: 'Wood-fired dough, mozzarella, basil, mushrooms, black olives and truffle oil.' },
  { id: 2, name: 'Burrata Pomodoro', category: 'Starter', price: 14, rating: 4.8, image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=900&q=85', description: 'Creamy burrata with tomato reduction, pesto, olive oil and roasted bread.' },
  { id: 3, name: 'Mediterranean Salad', category: 'Healthy', price: 12, rating: 4.7, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85', description: 'Fresh greens, cherry tomatoes, avocado, parmesan, roasted seeds and citrus dressing.' },
  { id: 4, name: 'Grilled Sea Bass', category: 'Main Course', price: 24, rating: 4.9, image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85', description: 'Charcoal grilled sea bass with lemon butter, herbs and seasonal vegetables.' },
  { id: 5, name: 'Penne Arrabbiata', category: 'Pasta', price: 15, rating: 4.8, image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=85', description: 'Spicy tomato sauce, garlic, parsley, chili flakes and parmesan.' },
  { id: 6, name: 'Classic Tiramisu', category: 'Dessert', price: 9, rating: 4.9, image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85', description: 'Mascarpone cream, espresso soaked biscuits and cocoa dust.' }
];

const orders = [];
const reservations = [];

app.get('/api/menu', (req, res) => res.json(menu));
app.get('/api/stats', (req, res) => res.json({ orders: orders.length, reservations: reservations.length, dishes: menu.length }));

app.post('/api/orders', (req, res) => {
  const { name, phone, address, items } = req.body;
  if (!name || !phone || !address || !items) return res.status(400).json({ message: 'Please complete all order fields.' });
  const order = { id: Date.now(), name, phone, address, items, status: 'received', createdAt: new Date().toISOString() };
  orders.push(order);
  res.status(201).json({ message: 'Order received successfully. Rosetti team will contact you soon.', order });
});

app.post('/api/reservations', (req, res) => {
  const { name, phone, date, guests } = req.body;
  if (!name || !phone || !date || !guests) return res.status(400).json({ message: 'Please complete all reservation fields.' });
  const reservation = { id: Date.now(), name, phone, date, guests, status: 'confirmed', createdAt: new Date().toISOString() };
  reservations.push(reservation);
  res.status(201).json({ message: 'Your table reservation has been confirmed.', reservation });
});

app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`Rosetti Restaurant running on http://localhost:${PORT}`));
