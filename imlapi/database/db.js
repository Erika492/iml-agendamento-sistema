const Sequelize = require('sequelize')
require('dotenv').config()

const db = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        dialect: 'mysql',
        host: process.env.DB_HOST,
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false
            }
        },
    }
)
db.authenticate().then(() => {
    console.log("Conectado ao banco de dados!")
}).catch((error) => {
    console.log("Conexão com banco de dados falhou " + error)
})

module.exports = db