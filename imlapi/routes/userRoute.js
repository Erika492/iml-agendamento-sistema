'use strict'

const express = require('express')
const router = express.Router()
const usersController = require('../controllers/userController')

router.get('/', usersController.getAllUsers)
router.post('/', usersController.createNewUser)
router.post('/', usersController.validateLogin)
router.post('/', usersController.recoveryPassword)
router.delete('/', usersController.deleteUser)

module.exports = router;