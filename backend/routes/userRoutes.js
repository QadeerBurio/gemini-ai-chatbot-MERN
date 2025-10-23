const express = require('express');
const { getAllUsers, signup, login, verifyUser , userLogout} = require('../handlers/userHandlers');
const { validateUser, validate } = require('../libs/dataValidator'); // ✅ Corrected here
const { verifyToken } = require('../libs/jwtToken');
const router = express.Router();

router.get('/', getAllUsers);
router.post('/signup', validateUser, validate, signup);
router.post('/login', login);
router.get('/auth-status', verifyToken, verifyUser)
router.get('/logout', userLogout)
module.exports = router;
