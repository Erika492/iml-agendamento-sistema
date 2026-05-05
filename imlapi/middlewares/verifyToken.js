const jwt = require('jsonwebtoken');

function verifyToken(req, res, next) {
  
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ message: "Você não tem autorização para acessar esta URL." });
  }

  // Verifica se o cabeçalho Authorization está no formato correto ("Bearer <token>")
  const tokenParts = authHeader.split(' ');
  if (tokenParts.length !== 2 || tokenParts[0] !== 'Bearer') {
    return res.status(401).json({ message: "Token inválido." });
  }
  
  const token = tokenParts[1];
  console.log(token)

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Token inválido." });
    }

    req.user = decoded;
    next();
  });
}

module.exports = verifyToken;
