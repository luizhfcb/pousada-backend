const Usuario = require('../models/Usuario');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.registrar = async (req, res) => {
  try {
    const { nome, email, senha, cargo } = req.body;

    // Verifica se o usuário já existe
    const usuarioExistente = await Usuario.findOne({ email });
    if (usuarioExistente) {
      return res.status(400).json({ erro: 'E-mail já cadastrado.' });
    }

    // Criptografa a senha antes de salvar no banco
    const salt = await bcrypt.genSalt(10);
    const senhaCriptografada = await bcrypt.hash(senha, salt);

    // Cria o novo usuário
    const novoUsuario = new Usuario({
      nome,
      email,
      senha: senhaCriptografada,
      cargo
    });

    await novoUsuario.save();
    res.status(201).json({ mensagem: 'Usuário cadastrado com sucesso!' });

  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao registrar usuário.', detalhes: erro.message });
  }
};

// Função para fazer o login e gerar o Token JWT
exports.login = async (req, res) => {
  try {
    const { email, senha } = req.body;

    // Busca o usuário pelo e-mail
    const usuario = await Usuario.findOne({ email });
    if (!usuario) {
      return res.status(400).json({ erro: 'Usuário não encontrado.' });
    }

    // Compara a senha digitada com a senha criptografada do banco
    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(400).json({ erro: 'Senha incorreta.' });
    }

    // Se tudo estiver certo, gera o Token JWT
    const token = jwt.sign(
      { id: usuario._id, cargo: usuario.cargo }, // Dados que vão dentro do token
      process.env.JWT_SECRET,                    // Nossa chave secreta do .env
      { expiresIn: '1d' }                        // Token expira em 1 dia
    );

    res.json({ mensagem: 'Login realizado com sucesso!', token });

  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao fazer login.', detalhes: erro.message });
  }
};