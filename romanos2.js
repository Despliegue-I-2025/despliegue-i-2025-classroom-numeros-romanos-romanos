// Mapeo de valores romanos individuales
const valoresRomanos = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000
};

// Convertir romano → arábico
function romanoAArabico(romano) {
  if (!romano || typeof romano !== "string") {
    throw new Error("Entrada inválida");
  }

  romano = romano.toUpperCase();

  let total = 0;
  let anterior = 0;

  for (let i = romano.length - 1; i >= 0; i--) {
    const valor = valoresRomanos[romano[i]];
    if (!valor) throw new Error("Número romano inválido");

    if (valor < anterior) {
      total -= valor;
    } else {
      total += valor;
      anterior = valor;
    }
  }

  return total;
}

// Convertir arábico → romano
function arabicoARomano(numero) {
  if (typeof numero !== "number" || numero <= 0 || numero >= 4000) {
    throw new Error("Número fuera de rango (1 - 3999)");
  }

  const valores = [
    { valor: 1000, simbolo: "M" },
    { valor: 900, simbolo: "CM" },
    { valor: 500, simbolo: "D" },
    { valor: 400, simbolo: "CD" },
    { valor: 100, simbolo: "C" },
    { valor: 90, simbolo: "XC" },
    { valor: 50, simbolo: "L" },
    { valor: 40, simbolo: "XL" },
    { valor: 10, simbolo: "X" },
    { valor: 9, simbolo: "IX" },
    { valor: 5, simbolo: "V" },
    { valor: 4, simbolo: "IV" },
    { valor: 1, simbolo: "I" }
  ];

  let resultado = "";

  for (const item of valores) {
    while (numero >= item.valor) {
      resultado += item.simbolo;
      numero -= item.valor;
    }
  }

  return resultado;
}

module.exports = {
  romanoAArabico,
  arabicoARomano
};
