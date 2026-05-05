'use strict'

const express = require('express')
const router = express.Router()
const scheduleController = require('../controllers/scheduleController')

router.get('/', scheduleController.getDaysAvaible)
router.post('/', scheduleController.getHoursAvaibleByDay)
router.post('/', scheduleController.confirmSchedule)
router.post('/', scheduleController.createNewDate)
router.delete('/', scheduleController.deleteSchedule)

module.exports = router;