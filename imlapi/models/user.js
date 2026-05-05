const Sequelize = require('sequelize')
const database = require('../database/db')
const USER_ROLES = require('../models/userRoles')

const User = database.define('users', {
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
  username: {
    type: Sequelize.STRING,
    allowNull: false,
    unique: true
  },
  email: {
    type: Sequelize.STRING,
    allowNull: false,
    unique: true
  },
  password: {
    type: Sequelize.STRING,
    allowNull: false
  },
  role: {
    type: Sequelize.STRING,
    allowNull: false,
    validate: {
      isIn: [USER_ROLES]
    }
  },
  resetPasswordToken: {
    type: Sequelize.STRING,
    allowNull: true
  },
});

module.exports = User