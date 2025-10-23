const express = require('express');
const router = express.Router();

const { verifyToken } = require('../libs/jwtToken');
const { chatCompletionValidator, validate } = require('../libs/dataValidator');
const { generateChatCompletion, sendChatsToUser, deleteChats } = require('../handlers/chatHandlers');

// ✅ Protected route for new chat
router.post('/new', verifyToken, chatCompletionValidator, validate, generateChatCompletion);
router.get('/all-chats', verifyToken, sendChatsToUser);
router.delete('/delete', verifyToken, deleteChats);


module.exports = router;
