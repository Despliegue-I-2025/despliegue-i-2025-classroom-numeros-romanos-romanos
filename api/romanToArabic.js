function romanoAArabico(romano) {
  if (!romano || typeof romano !== "string") {
    throw new Error("Entrada inválida");
  }

  romano = romano.toUpperCase();

  // Validar que solo tenga caracteres romanos válidos
  if (!/^[IVXLCDM]+$/.test(romano)) {
    throw new Error("Número romano inválido");
  }

  // Validar repeticiones ilegales:
  // - I, X, C y M pueden repetirse hasta 3 veces: III, XXX, CCC, MMM
  // - V, L y D NO pueden repetirse nunca
  if (/IIII|XXXX|CCCC|MMMM/.test(romano)) {
    throw new Error("Número romano inválido");
  }

  if (/VV|LL|DD/.test(romano)) {
    throw new Error("Número romano inválido");
  }

  // Validar restas inválidas (como IC, XM, IL, XD, etc.)
  const restasInvalidas = [
    "IL", "IC", "ID", "IM",
    "XD", "XM",
    "VX", "VL", "VC", "VD", "VM",
    "LC", "LD", "LM",
    "DM"
  ];

  for (const invalida of restasInvalidas) {
    if (romano.includes(invalida)) {
      throw new Error("Número romano inválido");
    }
  }

  // SI todo está bien, hacemos la conversión
  let total = 0;
  let anterior = 0;

  for (let i = romano.length - 1; i >= 0; i--) {
    const valor = valoresRomanos[romano[i]];

    if (valor < anterior) {
      total -= valor;
    } else {
      total += valor;
      anterior = valor;
    }
  }

  return total;
}
