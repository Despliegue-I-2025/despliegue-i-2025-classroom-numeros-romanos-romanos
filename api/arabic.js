const { arabicoARomano } = require("../romanos");

module.exports = (req, res) => {
  const valor = parseInt(req.query.valor);

  try {
    const resultado = arabicoARomano(valor);
    res.status(200).json({ resultado });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
