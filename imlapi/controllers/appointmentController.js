const Appointment = require("../models/appointment");
const Schedule = require("../models/schedule");
const connection = require("../database/connection");
const connectionWithPromise = require("../database/connectionWithPromise");
const emailService = require("../services/mail");
const protocolGenerate = require("../utils/protocolGenerator");
const { createTokenForConfirmPayment, verifyTokenForConfirmPayment } = require("../middlewares/auth");
const currentDate = require("../utils/getCurrentDate.js");

exports.getAppointmentByCPForPROTOCOL = async (req, res, next) => {
    const { cpf } = req.body;

    try {
        const [result] = await connectionWithPromise.query(
            "SELECT fullName, status, protocol, date, hour, status FROM appointments WHERE cpf = ?",
            [cpf]
        );
        res.status(200).json(result);
    } catch (error) {
        return res
            .status(500)
            .json({ message: "Não foi encontrado nenhum protocolo" });
    }
};

exports.getAppointmentWithStatusInAnalysis = async (req, res, next) => {
    try {
        const [result] = await connectionWithPromise.query(
            "SELECT fullName, cpf, protocol, email, file, status FROM appointments WHERE status = ? ORDER BY fullName ASC",
            ["Em análise"]
        );
        res.status(200).json(result);
    } catch (error) {
        return res
            .status(500)
            .json({ message: "Não foi encontrado nenhum protocolo" });
    }
};

exports.createNewAppointment = async (req, res, next) => {
    const protocol = protocolGenerate();

    const {
        fullName,
        cpf,
        phone,
        email,
        street,
        number,
        complement,
        district,
        city,
        state,
        cep,
        date,
        hour,
        type,
        status,
        file,
    } = req.body;

    // valida para que nenhum campo obrigatório seja enviado em branco
    if (!fullName) {
        res.status(400).json({ message: "O nome completo é obrigatório" });
        return;
    }
    if (!cpf) {
        res.status(400).json({ message: "O CPF é obrigatório" });
        return;
    }
    if (!phone || !email) {
        res.status(400).json({ message: "Telefone ou email é obrigatório" });
        return;
    }
    if (!street) {
        res.status(400).json({ message: "Rua é obrigatório" });
        return;
    }
    if (!number) {
        res.status(400).json({ message: "Número é obrigatório" });
        return;
    }
    if (!district) {
        res.status(400).json({ message: "Bairro é obrigatório" });
        return;
    }
    if (!city) {
        res.status(400).json({ message: "Cidade é obrigatório" });
        return;
    }
    if (!state) {
        res.status(400).json({ message: "Estado é obrigatório" });
        return;
    }
    if (!cep) {
        res.status(400).json({ message: "CEP é obrigatório" });
        return;
    }

    if (!file) {
        res.status(400).json({ message: "O comprovante é obrigatório" });
    }

    try {
        const [result] = await connectionWithPromise.query(
            `SELECT * FROM appointments WHERE fullName = ? AND cpf = ? AND (status = 'Em análise' OR status = 'Pagamento Confirmado' OR status = 'Confirmado')`,
            [fullName, cpf]
        );

        // valida se já existe um agendamento com o mesmo nome e cpf que o status é aguardando pagamento
        if (result.length > 0) {
            console.log(result)
            return res
                .status(409)
                .json({ message: "Já existe um agendamento para esta pessoa." });
        } else {
            Appointment.create({
                fullName: fullName,
                cpf: cpf,
                phone: phone,
                email: email,
                street: street,
                number: number,
                complement: complement,
                district: district,
                city: city,
                state: state,
                cep: cep,
                date: date,
                hour: hour,
                type: type,
                status: status,
                protocol: protocol,
                file: file,
            }).then(() => {

                const emailCreateAppointment = `
                <html>
                <head>
                <style>
                    /* Estilos CSS para melhorar a aparência do e-mail */
                    body {
                    font-family: Arial, sans-serif;
                    background-color: #f5f5f5;
                    margin: 0;
                    padding: 0;
                    }
                    .container {
                    max-width: 600px;
                    margin: 0 auto;
                    padding: 20px;
                    background-color: #ffffff;
                    box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
                    border-radius: 5px;
                    }
                    h1 {
                    color: #333333;
                    }
                    p {
                    color: #666666;
                    }
                </style>
                </head>
                <body>
                <div class="container">
                    <h1>Agendamento Realizado com Sucesso!</h1>
                    <p>Prezado(a) <strong>${fullName}</strong>,</p>
                    <p>Seu agendamento para o exame de corpo de delito para o seguro DPVAT foi realizado com sucesso!</p>
                    <p>Seu protocolo é: <strong>${protocol}</strong>.</p>
                    <p>Quando o pagamento for confirmado, será enviado um novo e-mail para confirmação do horário.</p>
                </div>
                </body>
                </html>
                `;

                emailService.sendEmail(
                    email,
                    "Agendamento realizado com sucesso!",
                    emailCreateAppointment
                );

                res.status(200).json({ message: "Adicionado com sucesso!" });
                return;
            });
        }
    } catch (error) {
        return res.status(500).json({ error: error });
    }
};

exports.confirmAppointment = async (req, res, next) => {

    const { protocol, fullName, cpf } = req.body;

    if (!protocol) {
        res.status(400).json({ message: "O protocolo é obrigatório" });
        return;
    }

    if (!fullName) {
        res.status(400).json({ message: "O nome completo é obrigatório" });
        return;
    }

    if (!cpf) {
        res.status(400).json({ message: "O CPF é obrigatório" });
        return;
    }

    const appointment = await Appointment.findOne({
        where: { protocol: protocol, fullName: fullName, cpf: cpf },
    });

    if (!appointment) {
        return res
            .status(404)
            .json({ message: "Esse agendamento não está em análise" });
    }

    const token = createTokenForConfirmPayment({ protocol, fullName, cpf });
    appointment.confirmPayment = token;
    await appointment.save();

    try {
        await appointment.update(
            { status: "Pagamento Confirmado" },
            { where: { protocol: protocol, fullName: fullName, cpf: cpf } }
        );

        const emailConfirmBody = `
<html>
<head>
  <style>
    /* Estilos CSS para melhorar a aparência do e-mail */
    body {
      font-family: Arial, sans-serif;
      background-color: #f5f5f5;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 20px;
      background-color: #ffffff;
      box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
      border-radius: 5px;
    }
    h1 {
      color: #333333;
    }
    p {
      color: #666666;
    }
    a {
      color: #0078d4;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Confirmamos seu pagamento</h1>
    <p>Prezado(a) ${fullName},</p>
    <p>Confirmamos o recebimento do seu pagamento. Agora você pode selecionar um horário para realizar seu atendimento.</p>
    <p>Clique no link a seguir para selecionar um horário:</p>
    <p><a href="https://imlapp.vercel.app/confirmar-agendamento/${token}">Selecionar Horário</a></p>
  </div>
</body>
</html>
`;

        await emailService.sendEmail(
            appointment.email,
            "Pagamento confirmado",
            emailConfirmBody
        );

        return res
            .status(200)
            .json({ message: "Pagamento confirmado com sucesso!" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erro ao confirmar pagamento." });
    }
};

exports.cancelAppointment = async (req, res, next) => {
    
    const { protocol, fullName, cpf } = req.body;

    if (!protocol) {
        res.status(400).json({ message: "O protocolo é obrigatório" });
        return;
    }

    if (!fullName) {
        res.status(400).json({ message: "O nome completo é obrigatório" });
        return;
    }

    if (!cpf) {
        res.status(400).json({ message: "O CPF é obrigatório" });
        return;
    }

    const appointment = await Appointment.findOne({
        where: {
            protocol: protocol,
            fullName: fullName,
            cpf: cpf,
            status: "Em análise",
        },
    });
    const email = appointment.email;

    if (!appointment) {
        return res
            .status(404)
            .json({ message: "Esse agendamento não está em análise" });
    }

    try {

        await appointment.update(
            { status: "Cancelado" },
            { where: { protocol: protocol, fullName: fullName, cpf: cpf } }
        );

        const emailCancelBody = `
            <html>
            <head>
            <style>
                /* Estilos CSS para melhorar a aparência do e-mail */
                body {
                font-family: Arial, sans-serif;
                background-color: #f5f5f5;
                margin: 0;
                padding: 0;
                }
                .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #ffffff;
                box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
                border-radius: 5px;
                }
                h1 {
                color: #333333;
                }
                p {
                color: #666666;
                }
                ul {
                list-style-type: none;
                padding: 0;
                }
                li {
                margin-bottom: 10px;
                }
            </style>
            </head>
            <body>
            <div class="container">
                <h1>Lamentamos informar que o seu agendamento foi cancelado</h1>
                <p>Prezado(a) ${fullName},</p>
                <p>Lamentamos informar que o seu agendamento foi cancelado. Caso precise entrar em contato conosco, estamos à disposição nos seguintes canais:</p>
                <ul>
                <li>Telefone: +55 68 3223 8553</li>
                <li>Email: <a href="mailto:imlac@gmail.com">imlac@gmail.com</a></li>
                </ul>
                <p>Ou se desejar, se dirija à sede do IML em:</p>
                <p>Av. Antônio da Rocha Viana, 1294</p>
                <p>Bosque, Rio Branco, Acre</p>
                <p>CEP: 69900-634</p>
                <p>Lamentamos pelo inconveniente e estamos à disposição para ajudar.</p>
            </div>
            </body>
            </html>
            `;

        await emailService.sendEmail(
            email,
            "Agendamento cancelado",
            emailCancelBody
        );

        return res
            .status(200)
            .json({ message: "Agendamento cancelado com sucesso!" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erro ao cancelar agendamento." });
    }

}

exports.missedAppointment = async (req, res, next) => {

    const { protocol, fullName, cpf } = req.body

    if (!protocol) {
        res.status(400).json({ message: "O protocolo é obrigatório" })
        return
    }

    if (!fullName) {
        res.status(400).json({ message: "O nome completo é obrigatório" })
        return
    }

    if (!cpf) {
        res.status(400).json({ message: "O CPF é obrigatório" })
        return
    }

    const appointment = await Appointment.findOne({ where: { protocol: protocol, fullName: fullName, cpf: cpf } })

    if (!appointment) {
        return res.status(404).json({ message: "Erro ao encontrar agendamento" })
    }

    
    try {
            
        await appointment.update({ status: "Não Compareceu" }, { where: { protocol: protocol, fullName: fullName, cpf: cpf } })
        
        const emailConfirmWithDateBody = `
            <html>
            <head>
            <style>
                /* Estilos CSS para melhorar a aparência do e-mail */
                body {
                font-family: Arial, sans-serif;
                background-color: #f5f5f5;
                margin: 0;
                padding: 0;
                }
                .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #ffffff;
                box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
                border-radius: 5px;
                }
                h1 {
                color: #333333;
                }
                p {
                color: #666666;
                }
                ul {
                list-style-type: none;
                padding: 0;
                }
                li {
                margin-bottom: 10px;
                }
            </style>
            </head>
            <body>
            <div class="container">
                <h1>Lamentamos informar que o seu agendamento foi cancelado por falta de comparecimento</h1>
                <p>Prezado(a) usuário,</p>
                <p>Lamentamos informar que o seu agendamento marcado para o dia ${appointment.date} às ${appointment.hour} foi cancelado devido à falta de comparecimento.</p>
                <p>Caso precise entrar em contato conosco, estamos à disposição nos seguintes canais:</p>
                <ul>
                <li>Telefone: +55 68 3223 8553</li>
                <li>Email: <a href="mailto:imlac@gmail.com">imlac@gmail.com</a></li>
                </ul>
                <p>Ou, se desejar, pode se dirigir à sede do IML em:</p>
                <p>Av. Antônio da Rocha Viana, 1294</p>
                <p>Bosque, Rio Branco, Acre</p>
                <p>CEP: 69900-634</p>
                <p>Lamentamos pelo inconveniente e estamos à disposição para ajudar.</p>
            </div>
            </body>
            </html>
            `;

        await emailService.sendEmail(
            appointment.email,
            "Agendamento cancelado",
            emailConfirmWithDateBody
        )

        return res.status(200).json({ message: "Status alterado para não compareceu" })

    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Erro ao atualizar agendamento" })
    }

}

exports.finishAppointment = async (req, res, next) => {

    const { protocol, fullName, cpf } = req.body

    if (!protocol) {
        res.status(400).json({ message: "O protocolo é obrigatório" })
        return
    }

    if (!fullName) {
        res.status(400).json({ message: "O nome completo é obrigatório" })
        return
    }

    if (!cpf) {
        res.status(400).json({ message: "O CPF é obrigatório" })
        return
    }

    const appointment = await Appointment.findOne({ where: { protocol: protocol, fullName: fullName, cpf: cpf } })

    if (!appointment) {
        return res.status(404).json({ message: "Erro ao encontrar agendamento" })
    }

    try {

        await appointment.update({ status: "Realizado" }, { where: { protocol: protocol, fullName: fullName, cpf: cpf } })


        const emailFinishBody = `
            <html>
            <head>
            <style>
                /* Estilos CSS para melhorar a aparência do e-mail */
                body {
                font-family: Arial, sans-serif;
                background-color: #f5f5f5;
                margin: 0;
                padding: 0;
                }
                .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #ffffff;
                box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
                border-radius: 5px;
                }
                h1 {
                color: #333333;
                }
                p {
                color: #666666;
                }
                ul {
                list-style-type: none;
                padding: 0;
                }
                li {
                margin-bottom: 10px;
                }
            </style>
            </head>
            <body>
            <div class="container">
                <h1>Seu agendamento foi finalizado com sucesso</h1>
                <p>Prezado(a) usuário,</p>
                <p>Seu agendamento foi finalizado com sucesso. Caso precise entrar em contato conosco, estamos à disposição nos seguintes canais:</p>
                <ul>
                <li>Telefone: +55 68 3224 1300</li>
                <li>Email: <a href="mailto:iml@gmail.com">iml@gmail.com</a></li>
                </ul>
                <p>Ou, se desejar, pode se dirigir à sede do IML em:</p>
                <p>Av. Antônio da Rocha Viana, 1248</p>
                <p>Bosque, Rio Branco, Acre</p>
                <p>CEP: 69900-526</p>
            </div>
            </body>
            </html>
            `;

        await emailService.sendEmail(
            appointment.email,
            "Agendamento finalizado",
            emailFinishBody
        )

        return res.status(200).json({ message: "Status alterado para finalizado" })

    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Erro ao atualizar agendamento" })
    }

}

exports.confirmAppointmentWithSchedule = async (req, res, next) => {
    const { date, hour } = req.body;
    const token = req.params.token;

    if (!token) {
        console.error("O token é obrigatório");
        return res.status(422).json({ message: "O token é obrigatório" });
    }

    if (!date) {
        console.error("A data é obrigatória");
        return res.status(422).json({ message: "A data é obrigatória" });
    }

    if (!hour) {
        console.error("O horário é obrigatório");
        return res.status(422).json({ message: "O horário é obrigatório" });
    }

    const payload = verifyTokenForConfirmPayment(token);

    if (!payload) {
        console.error("Token inválido");
        return res.status(422).json({ message: "Token inválido." });
    }

    const schedule = await Schedule.findOne({
        where: { date: date, hour: hour },
    });

    if (!schedule) {
        console.error("Horário não disponível");
        return res.status(404).json({ message: "Horário não disponível." });
    }

    schedule.disponibility = "unavailable";
    await schedule.save();

    const appointment = await Appointment.findOne({
        where: {
            protocol: payload.protocol,
            fullName: payload.fullName,
            cpf: payload.cpf,
        },
    });

    if (!appointment) {
        console.error("Agendamento não encontrado");
        return res.status(404).json({ message: "Agendamento não encontrado" + appointment });
    }

    try {
        
        await appointment.update({
            date: date,
            hour: hour,
            status: "Confirmado",
        });

        const emailConfirmWithScheduleBody = `
            <html>
            <head>
            <style>
                /* Estilos CSS para melhorar a aparência do e-mail */
                body {
                font-family: Arial, sans-serif;
                background-color: #f5f5f5;
                margin: 0;
                padding: 0;
                }
                .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #ffffff;
                box-shadow: 0 4px 8px 0 rgba(0, 0, 0, 0.2);
                border-radius: 5px;
                }
                h1 {
                color: #333333;
                }
                p {
                color: #666666;
                }
                ul {
                list-style-type: none;
                padding: 0;
                }
                li {
                margin-bottom: 10px;
                }
            </style>
            </head>
            <body>
            <div class="container">
                <h1>Seu agendamento foi confirmado</h1>
                <p>Prezado(a) usuário,</p>
                <p>Seu agendamento foi confirmado para o dia ${date} às ${hour}.</p>
                <p>Local:</p>
                <ul>
                <li>Instituto Médico Legal (IML)</li>
                <li>Av. Antônio da Rocha Viana, 1248</li>
                <li>Bosque, Rio Branco, Acre</li>
                <li>CEP: 69900-526</li>
                </ul>
                <p>Caso precise entrar em contato conosco antes do seu agendamento, estamos à disposição nos seguintes canais:</p>
                <ul>
                <li>Telefone: +55 68 3224 1300</li>
                <li>Email: <a href="mailto:iml@gmail.com">iml@gmail.com</a></li>
                </ul>
                <p>Obrigado por escolher nossos serviços!</p>
            </div>
            </body>
            </html>
            `;

        emailService.sendEmail(
            appointment.email,
            "Horário confirmado",
            emailConfirmWithScheduleBody            
        );

        
        return res.status(200).json({ message: "Horário confirmado com sucesso!" });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erro ao confirmar horário." });
    }
    
}

exports.getAppointmentsToday = async(req, res, next) => {

    const today = currentDate()
    console.log(today)
    try {
        const [ result ] = await connectionWithPromise.query("SELECT * FROM appointments WHERE date = ? AND status = 'Confirmado' ORDER BY fullName ASC", [today])
        res.status(200).json(result)
    } catch (error) {
        return res.status(500).json({ message: "Erro ao buscar agendamentos." });
    }
 
}

exports.getAppointmentsCanceled = async(req, res, next) => {
    
        try {
            const [ result ] = await connectionWithPromise.query("SELECT protocol, fullName, cpf, phone, DATE_FORMAT(updatedAt, '%d/%m/%Y às %H:%i:%s') AS updatedAt FROM appointments WHERE status = ? ORDER BY fullName ASC", ["Cancelado"])
            res.status(200).json(result)
        } catch (error) {
            console.error(error)
            return res.status(500).json({ message: "Erro ao buscar agendamentos." });
        }
    
}

exports.getAppoitnmentsAbsent = async(req, res, next) => {

    try {
        const [ result ] = await connectionWithPromise.query("SELECT * FROM appointments WHERE status = ? ORDER BY fullName ASC", ["Não Compareceu"])
        res.status(200).json(result)
    } catch (error) {
        console.error(error)
        return res.status(500).json({ message: "Erro ao buscar agendamentos." });
    }

}