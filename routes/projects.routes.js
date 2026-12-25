const express = require('express')
const router = express.Router()
const {
  getProjects,addProjects,deleteProject
} = require('../controllers/projects.controller')

router.route('/projects')
  .get(getProjects)
  .post(addProjects)
router.delete('/project/:id',deleteProject)

module.exports = router