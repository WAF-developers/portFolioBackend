const express = require('express')
const router = express.Router()
const {
  getUsers,addUser,deleteUser
} = require('../controllers/users.controller')
const { getMembers,addMember } = require('../controllers/members.controller')

router.route('/users')
  .get(getUsers)
  .post(addUser)
router.delete('/user/:id',deleteUser)
router.get('/members',getMembers)
router.post('/members',addMember)
module.exports = router