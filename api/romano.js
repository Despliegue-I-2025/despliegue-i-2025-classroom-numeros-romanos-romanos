const { romanoAArabico } = require("../romanos");

module.exports = (req, res) => {
  const { valor } = req.query;

  try {
    const resultado = romanoAArabico(valor);
    res.status(200).json({ resultado });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
