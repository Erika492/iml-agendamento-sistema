'use strict'

const express = require('express')
const router = express.Router()
const appointmentController = require('../controllers/appointmentController')

router.get('/', appointmentController.getAppointmentWithStatusInAnalysis)
router.post('/', appointmentController.createNewAppointment)
router.patch('/', appointmentController.confirmAppointment)
router.patch('/', appointmentController.cancelAppointment)
router.patch('/', appointmentController.missedAppointment)
router.patch('/', appointmentController.finishAppointment)
router.post('/', appointmentController.confirmAppointmentWithSchedule)
router.get('/', appointmentController.getAppointmentsToday)
router.get('/', appointmentController.getAppointmentsCanceled)
router.get('/', appointmentController.getAppoitnmentsAbsent)

module.exports = router