'use strict'

const express = require('express')
const bodyParser = require('body-parser')
const app = express()
const cors = require('cors')
const verifyToken = require('../middlewares/verifyToken')

//Carregando controllers
const appointmentController = require('../controllers/appointmentController')
const userController = require('../controllers/userController')
const scheduleController = require('../controllers/scheduleController')

app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: false}))


// rotas relacionadas a agendamento
app.post('/newAppointment', appointmentController.createNewAppointment)
app.post('/monitoring', appointmentController.getAppointmentByCPForPROTOCOL)
app.get('/appointments', verifyToken, appointmentController.getAppointmentWithStatusInAnalysis)
app.patch('/confirmAppointment', verifyToken, appointmentController.confirmAppointment)
app.patch('/cancelAppointment', verifyToken, appointmentController.cancelAppointment)
app.patch('/missedAppointment',verifyToken, appointmentController.missedAppointment)
app.patch('/finishAppointment', appointmentController.finishAppointment)
app.post('/confirmAppointmentWithSchedule/:token', appointmentController.confirmAppointmentWithSchedule)
app.get('/appointmentsToday', appointmentController.getAppointmentsToday)
app.get('/appointmentsCanceled',verifyToken, appointmentController.getAppointmentsCanceled)
app.get('/appointmentsAbsent',verifyToken, appointmentController.getAppoitnmentsAbsent)

// rotas relacionadas a usuários
app.post('/login', userController.validateLogin)
app.post('/register',verifyToken, userController.createNewUser)
app.get('/getAllUsers', verifyToken, userController.getAllUsers)
app.post('/request-password-reset', userController.recoveryPassword)
app.post('/reset-password/:token', userController.resetPassword)

// rotas relacionadas a datas
app.get('/daysAvaible', scheduleController.getDaysAvaible)
app.post('/hoursAvaibleByDay', scheduleController.getHoursAvaibleByDay)
app.post('/newDate',verifyToken, scheduleController.createNewDate)
app.get('/dates',verifyToken, scheduleController.getScheduleAvaible)
app.get('/hoursByDay', scheduleController.getHoursAvaibleByDay)
app.get('/getDaysAvaible', scheduleController.getDaysAvaible)
app.post('/createSchedule',verifyToken, scheduleController.createNewDate)
app.post('/createDate', verifyToken, scheduleController.createDate)
app.delete('/deleteSchedule/:date', verifyToken, scheduleController.deleteSchedule)

module.exports = app