const { romanoAArabico, arabicoARomano } = require("../api/romanos");

describe("romanoAArabico", () => {
  test("convierte números simples", () => {
    expect(romanoAArabico("I")).toBe(1);
    expect(romanoAArabico("X")).toBe(10);
  });

  test("convierte números complejos", () => {
    expect(romanoAArabico("XIV")).toBe(14);
    expect(romanoAArabico("MCMXCIV")).toBe(1994);
  });

  test("lanza error con valores inválidos", () => {
    expect(() => romanoAArabico("A")).toThrow();
    expect(() => romanoAArabico("IIII")).toThrow();
  });
});

describe("arabicoARomano", () => {
  test("convierte valores simples", () => {
    expect(arabicoARomano(1)).toBe("I");
    expect(arabicoARomano(10)).toBe("X");
  });

  test("convierte valores complejos", () => {
    expect(arabicoARomano(14)).toBe("XIV");
    expect(arabicoARomano(1994)).toBe("MCMXCIV");
  });

  test("lanza error con valores inválidos", () => {
    expect(() => arabicoARomano(0)).toThrow();
    expect(() => arabicoARomano(4000)).toThrow();
    expect(() => arabicoARomano(-5)).toThrow();
  });
});
