const express = require('express');
const childController = require('./child.controller');

const router = express.Router();

// Map routes to controller methods
router.post('/', childController.registerChild);
router.get('/', childController.getChildren);

module.exports = router;