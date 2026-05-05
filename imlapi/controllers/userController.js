const User = require("../models/user")
const connection = require("../database/connection")
const connectionPromise = require("../database/connectionWithPromise")
const USER_ROLES = require("../models/userRoles")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const { createTokenForResetPassword, verifyTokenForResetPassword } = require("../middlewares/auth")
const Usuario = require("../models/user")
const emailService = require('../services/mail')

exports.getAllUsers = (req, res, next) => {
  connection.query(
    "SELECT * FROM users",
    (err, result) => {
      if (err) {
        res
          .status(500)
          .json({ message: "Não foi possível realizar a solicitação" })
        return
      }
      res.status(200).json(result)
    }
  )
}

exports.createNewUser = async (req, res, next) => {
  const { fullName, username, email, password, confirmPassword, role } = req.body

  // função que valida se a senha é forte 

  function isStrongPassword(password) {
    const minLength = 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSpecialChars = /[!@#$%^&*()_+[\]{};':"\\|,.<>/?]+/.test(password);

    return (
      password.length >= minLength &&
      hasUppercase &&
      hasLowercase &&
      hasNumbers &&
      hasSpecialChars
    )
  }

  // valida para que nenhum campo seja enviado em branco

  if (!fullName) {
    return res.status(422).json({ message: "O nome completo é obrigatório!" })
  }
  if (!username) {
    return res.status(422).json({ message: "O username é obrigatório!" })
  }
  if (!email) {
    return res.status(422).json({ message: "O email é obrigatório!" })
  }
  if (!password) {
    return res.status(422).json({ message: "A senha é obrigatório!" })
  }

  if (password !== confirmPassword) {
    return res.status(422).json({ message: "As senhas precisam ser iguais!" })
  }

  if (!role) {
    return res.status(422).json({ message: "A função é obrigatória!" })
  }

  if (!USER_ROLES.includes(role)) {
    return res.status(422).json({ message: "Informe uma função válida! " })
  }

  if (!isStrongPassword(password)) {
    return res.status(422).json({ message: "A senha precisa ter no mínimo 8 caracteres, uma letra maiúscula, uma minúscula, um número e um caractere especial!" })
  }

  // verifica se email e nome de usuário já existem no banco de dados

  try {
    const [result] = await connectionPromise.query("SELECT email FROM users WHERE email = ?", [email])

    if (result.length > 0) {
      return res.json({ message: "O email já existe no banco de dados." })
    } else {
      const salt = await bcrypt.genSalt(12)
      const passwordHash = await bcrypt.hash(password, salt)

      User.create({
        fullName: fullName,
        username: username,
        password: passwordHash,
        email: email,
        role: role,

      })
        .then(() => {
          res.status(200).json({ message: "Adicionado com sucesso!" })
        })
        .catch(() => {
          res
            .status(500)
            .json({ message: "Nome de usuário já existe, tente outro! " })
        })
    }
  } catch (error) {
    return res.status(500).json({ error: error })
  }
}

exports.validateLogin = async (req, res) => {

  const { username, email, password } = req.body

  try {
    const query = "SELECT id, username, password FROM users WHERE username = ? OR email = ?"
    const [rows] = await connection.promise().query(query, [username, email])

    if (rows.length === 0) {
      return res.status(401).json({ message: "Usuário não encontrado." })
    }
    const user = rows[0]
    const passwordMatches = await bcrypt.compare(password, user.password)
    if (!passwordMatches) {
      return res.status(401).json({ message: "Senha incorreta." })
    }

    const payload = {
      userId: user.id,
      username: user.username,
    }

    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.setHeader("Authorization", `Bearer ${token}`)
    
    return res.status(200).json({message: "Login bem-sucedido!", token: token})

  } catch (error) {

    return res.status(500).json({ message: "Erro durante a validação do login." + error })
  }

}

exports.recoveryPassword = async (req, res, next) => {

  const { email  } = req.body

  if (!email) {
    return res.status(422).json({ message: "O email é obrigatório!" })
  }
  
  const usuario = await Usuario.findOne({ where: { email } });

  if (!usuario) {
    return res.status(404).json({ message: "Usuário não encontrado!" })
  }


  const token = createTokenForResetPassword( { email })
  usuario.resetPasswordToken = token
  await usuario.save()

  try {

    emailService.sendEmail(
      email,
      "Redifinicação de senha",
      `Clique no link a seguir para redefinir sua senha: https://imlapp.vercel.app/admin/redefinir-senha/${token}, esse link expira em 3 minutos.`

    )

    return res.status(200).json({ message: "E-mail de recuperação de senha enviado com sucesso!" })

  } catch (error) {
    console.error("Erro ao enviar e-mail:", error)
    return res.status(500).json({ message: "Erro ao enviar e-mail!" })
  }

}

exports.resetPassword = async (req, res, next) => {

  const token = req.params.token
  const { password } = req.body
  const { confirmPassword } = req.body

  function isStrongPassword(password) {
    const minLength = 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSpecialChars = /[!@#$%^&*()_+[\]{};':"\\|,.<>/?]+/.test(password);

    return (
      password.length >= minLength &&
      hasUppercase &&
      hasLowercase &&
      hasNumbers &&
      hasSpecialChars
    )
  }

  if (!token) {
    return res.status(422).json({ message: "Token não informado!" })
  }

  if (!password) {
    return res.status(422).json({ message: "A senha é obrigatório!" })
  }

  if (password !== confirmPassword) {
    return res.status(422).json({ message: "As senhas precisam ser iguais!" })
  }

  if (!isStrongPassword(password)) {
    return res.status(422).json({ message: "A senha precisa ter no mínimo 8 caracteres, uma letra maiúscula, uma minúscula, um número e um caractere especial!" })
  }

  const payload = verifyTokenForResetPassword(token)
  if (!payload) {
    return res.status(422).json({ message: "Token inválido!" })
  }


  const user = await Usuario.findOne({ where: { email: payload.email } })
  if (!user) {
    return res.status(404).json({ message: "Usuário não encontrado!" })
  }

  const newSalt = await bcrypt.genSalt(12)
  const newPasswordHash = await bcrypt.hash(password, newSalt)
  user.password = newPasswordHash
  user.resetPasswordToken = null
  await user.save()

  return res.status(200).json({ message: "Senha redefinida com sucesso!" })

}

exports.deleteUser = async (req, res, next) => {

  const { username, email } = req.body

  try {
    const query = `DELETE FROM users WHERE username = ? AND email = ?`
    const [result] = await connectionPromise.query(query, [username, email])

    if (result.affectedRows === 1) {
      return res.status(200).json({ message: "Usuário deletado com sucesso!" })
    } else if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Usuário não encontrado!" })
    } else {
      return res.status(500).json({ message: "Não foi possível deletar o usuário!" })
    }
  } catch (error) {
    console.error("Erro ao deletar usuário:", error)
    return res.status(500).json({ message: "Não foi possível deletar o usuário!" })
  }
}