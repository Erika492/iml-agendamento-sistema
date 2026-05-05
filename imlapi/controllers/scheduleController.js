const Schedule = require('../models/schedule')
const connection = require('../database/connection')
const connectionWithPromise = require('../database/connectionWithPromise')
const currentDate = require('../utils/getCurrentDate')

exports.getDaysAvaible = async(req, res) => {
    
    const today = currentDate()

    try {
        const [result] = await connectionWithPromise.query("SELECT DISTINCT date FROM schedules WHERE disponibility = 'available' ORDER BY date ASC")
        
        for (let i = 0; i < result.length; i++) {
            if (result[i].date < today) {
                result.splice(i, 1)
            }
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Não há horários disponíveis" })
        }
        
        res.status(200).json(result)

    } catch (error) {
        return res.status(500).json({ message: "Não foi possível encontrar horários disponíveis" })
    }

}

exports.getHoursAvaibleByDay = async(req, res) => {

    const { date } = req.body
    
    try {
        const [result] = await connectionWithPromise.query("SELECT hour FROM schedules WHERE date = ? AND disponibility = 'available'", [date])
        res.status(200).json(result)
    } catch (error) {
        return res.status(500).json({ message: "Não foi possível encontrar horários disponíveis" })
    }

}

exports.getScheduleAvaible = async(req, res) => {

    try {
        const [result] = await connectionWithPromise.query("SELECT * FROM schedules WHERE disponibility = 'available'")
        res.status(200).json(result)
    } catch (error) {
        return res.status(500).json({ message: "Não foi possível encontrar horários disponíveis" })
    }

}

exports.createNewDate = async(req, res) => {
    
    const { date, hour } = req.body

    if (!date) {
        return res.status(400).json({ message: "A data é obrigatória" })
    }

    if (!hour) {
        return res.status(400).json({ message: "O horário é obrigatório" })
    }

    try {
        const [ result ] = await connectionWithPromise.query("SELECT * FROM schedules WHERE date = ? AND hour = ?", [date, hour])
        if (result.length > 0) {
            return res.status(400).json({ message: "Este horário já está cadastrado" })
        } else {
            Schedule.create({
                date: date,
                hour: hour
            }).then(() => {
                return res.status(201).json({ message: "Horário cadastrado com sucesso" })
            })
        }
    } catch (error) {
        return res.status(500).json({ message: "Não foi possível cadastrar o horário" + error })
    }
}

exports.createDate = async(req, res) => {

    const { date } = req.body

    if (!date) {
        return res.status(400).json({ message: "A data é obrigatória" })
    }

    const schedule = await Schedule.findOne({ where: { date: date } })
    
    if (schedule) {
        return res.status(400).json({ message:"Esta data já está cadastrada"})
    }

    await Schedule.create({ date: date, hour: "08:00"  })
    await Schedule.create({ date: date, hour: "08:30"  })
    await Schedule.create({ date: date, hour: "09:00"  })
    await Schedule.create({ date: date, hour: "09:30"  })
    await Schedule.create({ date: date, hour: "10:00"  })
    await Schedule.create({ date: date, hour: "10:30"  })
    await Schedule.create({ date: date, hour: "11:00"  })
    await Schedule.create({ date: date, hour: "11:30"  })

    return res.status(201).json({ message: "Horários cadastrados com sucesso" })

}

exports.deleteSchedule = async(req, res) => {

    const date = req.params.date

    if (!date) {
        return res.status(400).json({ message: "A data é obrigatória" })
    }

    const schedule = await Schedule.findOne({ where: { date: date } })

    if (!schedule) {
        return res.status(400).json({ message: "Esta data não está cadastrada" })
    }

    try {
        await connectionWithPromise.query("DELETE FROM schedules WHERE date = ?", [date])
        res.status(200).json({ message: "Horários deletados com sucesso" })
    } catch (error) {
        return res.status(500).json({ message: "Não foi possível deletar os horários" })
    }


}