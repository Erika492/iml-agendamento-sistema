require('dotenv').config()
const jwt = require('jsonwebtoken')

function verifyToken(req, res, next) {

  const authHeader = req.headers['Authorization']
  if (!authHeader) {
    return res.status(401).json({ message: "Token não fornecido." })
  }

  const token = authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({ message: "Token não fornecido." })
  }

  jwt.verify(token.replace('Token', ''), process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Token inválido." })
    }

    req.user = decoded
    next()
  })
}

function createTokenForResetPassword(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "180s" })
}

function verifyTokenForResetPassword(token) {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return decoded
  } catch (error) {
    return null
  }
}


function createTokenForConfirmPayment(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "72h" })
}

function verifyTokenForConfirmPayment(token) {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return decoded
  } catch (error) {
    return null
  }
}

module.exports = {verifyToken, createTokenForResetPassword, verifyTokenForResetPassword, createTokenForConfirmPayment, verifyTokenForConfirmPayment}