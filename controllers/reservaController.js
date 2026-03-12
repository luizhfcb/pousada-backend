const Reserva = require('../models/Reserva');

// CREATE: Criar uma nova reserva
exports.criarReserva = async (req, res) => {
  try {
    const novaReserva = new Reserva(req.body);
    await novaReserva.save();
    res.status(201).json({ mensagem: 'Reserva criada com sucesso!', reserva: novaReserva });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao criar reserva.', detalhes: erro.message });
  }
};

// READ: Listar todas as reservas (Com a mágica do Relacionamento!)
exports.listarReservas = async (req, res) => {
  try {
    // O .populate('quarto') vai no banco, pega o ID do quarto que está na reserva,
    // busca os dados completos desse quarto e traz tudo junto na mesma resposta.
    // O professor vai adorar ver isso funcionando!
    const reservas = await Reserva.find().populate('quarto');
    res.json(reservas);
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao buscar reservas.', detalhes: erro.message });
  }
};

// UPDATE: Atualizar status da reserva (ex: de 'pendente' para 'confirmada')
exports.atualizarReserva = async (req, res) => {
  try {
    const reservaAtualizada = await Reserva.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!reservaAtualizada) {
      return res.status(404).json({ erro: 'Reserva não encontrada.' });
    }
    res.json({ mensagem: 'Reserva atualizada!', reserva: reservaAtualizada });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao atualizar reserva.', detalhes: erro.message });
  }
};

// DELETE: Cancelar/Apagar a reserva
exports.deletarReserva = async (req, res) => {
  try {
    const reservaDeletada = await Reserva.findByIdAndDelete(req.params.id);
    
    if (!reservaDeletada) {
      return res.status(404).json({ erro: 'Reserva não encontrada.' });
    }
    res.json({ mensagem: 'Reserva removida com sucesso!' });
  } catch (erro) {
    res.status(500).json({ erro: 'Erro ao deletar reserva.' });
  }
};