const express = require('express')
const router = express.Router()
const {
  getMessages,sentMessages,deleteMessage
} = require('../controllers/messages.controller')

router.route('/messages')
  .get(getMessages)
  .post(sentMessages)
router.delete('/message/:id',deleteMessage)

module.exports = router