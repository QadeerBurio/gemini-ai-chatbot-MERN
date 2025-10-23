const { randomUUID } = require('crypto');
const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  id: {
    type: String,
    default: randomUUID()
  },
  role: {
    type: String,
    enum: ['user', 'assistant'],
    required: true
  },
  content: {
    type: String,
    required: true
  }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true, minLength: 8 },
  chats: [chatSchema], // ✅ FIXED from "chat" to "chats"
});


module.exports = mongoose.model('User', userSchema);
