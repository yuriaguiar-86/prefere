const express = require('express');
const voteController = require('../controller/vote-controller');
const voteRouter = express.Router();

voteRouter.get('/votes', voteController.countAll);
voteRouter.get('/vote', voteController.findByAddress);
voteRouter.get('/percentage', voteController.findPercentage);
voteRouter.post('/votes', voteController.add);

module.exports = voteRouter;