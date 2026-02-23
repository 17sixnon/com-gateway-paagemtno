require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const app = express();
app.use(bodyParser.json());
app.use(express.static('public')); // ajuste se seu front estiver em outra pasta
const PORT = process.env.PORT || 3000;

app.post('/create-checkout-session', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: (req.body.items || []).map(item => ({
        price_data: {
          currency: 'brl',
          product_data: { name: item.name || 'Produto' },
          unit_amount: Math.round((item.unit_amount || 5.00) * 100),
        },
        quantity: item.quantity || 1,
      })),
      success_url: `http://localhost:${PORT}/success.html`,
      cancel_url: `http://localhost:${PORT}/cancel.html`,
    });
    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Server rodando em http://localhost:${PORT}`));