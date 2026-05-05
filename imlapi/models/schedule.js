const Sequelize = require('sequelize')
const database = require('../database/db')
const DEFAULT_HOURS = require('../models/defaultHours')

const Schedule = database.define('schedule', {
    id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    date: {
        type: Sequelize.STRING,
        allowNull: false
    },
    hour: {
        type: Sequelize.STRING,
        allowNull: false,
        validate: {
            isIn: [DEFAULT_HOURS]
        }
    },
    disponibility: {
        type: Sequelize.ENUM('available', 'unavailable'),
        allowNull: false,
        defaultValue: 'available'
    },
})

module.exports = Schedule