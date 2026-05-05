const Sequelize = require('sequelize')
const database = require('../database/db')
const APPOINTMENT_TYPES = require('../models/appointmentTypes')

const Appointment = database.define('appointment', {
    id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    fullName: {
        type: Sequelize.STRING,
        allowNull: false
    },
    cpf: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    phone: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    email: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    street: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    number: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    complement: {
        type: Sequelize.STRING,
        allowNull: true,
    },
    district: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    city: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    state: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    cep: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    date: {
        type: Sequelize.STRING,
        allowNull: true,
        defaultValue: null,
    },
    hour: {
        type: Sequelize.STRING,
        allowNull: true,
        defaultValue: null,
    },
    type: {
        type: Sequelize.STRING,
        defaultValue: 'DPVAT',
        allowNull: true,
    },
    status: {
        type: Sequelize.STRING,
        allowNull: true,
        defaultValue: 'Em análise',
        validate: {
            isIn: [APPOINTMENT_TYPES]
        }
    },
    protocol: {
        type: Sequelize.STRING,
        allowNull: false,
    },
    file: {
        type: Sequelize.TEXT('longtext'),
        allowNull: false,
    },
    confirmPaymentToken: {
        type: Sequelize.STRING,
        allowNull: true
    },
})

module.exports = Appointment
