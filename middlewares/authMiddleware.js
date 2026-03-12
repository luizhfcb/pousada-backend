const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // 1. O leão de chácara pede o crachá (Token) que vem no cabeçalho da requisição
  const token = req.header('Authorization');

  // 2. Se a pessoa chegou sem crachá, é barrada na hora (Erro 401 - Não autorizado)
  if (!token) {
    return res.status(401).json({ erro: 'Acesso negado. Nenhum token fornecido.' });
  }

  try {
    // 3. O padrão da web é enviar o token assim: "Bearer eyJhbGciOi..."
    // Então nós tiramos a palavra "Bearer " para sobrar só o código do token
    const tokenLimpo = token.replace('Bearer ', '');

    // 4. O leão de chácara usa a luz negra (a chave secreta) para ver se o token é verdadeiro
    const decodificado = jwt.verify(tokenLimpo, process.env.JWT_SECRET);

    // 5. Se for verdadeiro, ele anota quem é a pessoa e pendura no pescoço dela (req.usuario)
    // Assim, as próximas funções vão saber exatamente qual usuário está logado
    req.usuario = decodificado;

    // 6. Catraca liberada! Pode passar para a rota que você queria acessar
    next();
    
  } catch (erro) {
    // Se o token for falso, inventado ou tiver passado de 1 dia (vencido), cai aqui
    res.status(401).json({ erro: 'Token inválido ou expirado.' });
  }
};