const express = require('express');
const router = express.Router();
const { createUser, listUsers, getUser, updateUser, deleteUser } = require('../controllers/userController');
const { validateUserCreate, validateUserUpdate } = require('../validators/userValidators');
const auth = require('../middleware/auth');

// Protected routes - require API key
router.post('/', auth, validateUserCreate, createUser);
router.get('/', auth, listUsers);
router.get('/:id', auth, getUser);
router.put('/:id', auth, validateUserUpdate, updateUser);
router.delete('/:id', auth, deleteUser);

module.exports = router;
