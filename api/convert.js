const { romanoAArabico, arabicoARomano } = require('../romanos');

export default function handler(req, res) {
  const { tipo, valor } = req.query;

  try {
    let resultado;
    if (tipo === 'romano') {
      resultado = romanoAArabico(valor);
    } else if (tipo === 'arabico') {
      resultado = arabicoARomano(parseInt(valor));
    } else {
      throw new Error('Tipo inválido');
    }

    res.status(200).json({ resultado });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}