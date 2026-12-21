const express = require('express');
const mongoose = require('mongoose');
const User = require('./model/user');
const { validateContact } = require('../lib/contact');
const router = express.Router();

router.get('/add', (req, res) => res.redirect('/contact'));

router.post('/add', async (req, res) => {
  const message = validateContact(req.body);
  if (!message) {
    return res.status(400).send('Enter a valid name, email and message only.');
  }
  // Without a configured database, this is a non-persistent local demo.
  if (!process.env.MONGODB_URI) return res.redirect(303, '/users');
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).send('Contact storage is temporarily unavailable.');
  }
  try {
    await User.create(message);
    return res.redirect(303, '/users');
  } catch {
    return res.status(500).send('Unable to save the contact message.');
  }
});

module.exports = router;
