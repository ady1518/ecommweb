const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, maxlength: 254 },
  content: { type: String, required: true, maxlength: 2000 }
});

module.exports = mongoose.model('User', userSchema);
