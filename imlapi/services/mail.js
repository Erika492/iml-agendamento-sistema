require('dotenv').config()
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.HOST_MAIL,
  port: process.env.PORT_MAIL,
  secure: false,
  auth: {
    user: process.env.USER_MAIL,
    pass: process.env.PASS_MAIL,
  },
  tls: {
    rejectUnauthorized: false,
  }
});

const sendEmail = async (to, subject, html) => {

  const mailOptions = {
    from: 'Agendamentos de Serviços DPVAT - Instituto Médico Legal Acre',
    to,
    subject,
    html,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("E-mail enviado com sucesso: " + info.response);
    return true
  } catch (error) {
    console.error("Erro ao enviar e-mail: " + error);
    return false
  }
};

module.exports = {
  sendEmail,
};
