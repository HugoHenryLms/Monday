const { calcularTaxaEntrega } = require("./taxaEntrega");

describe("Validador de Taxa de Entrega por Distância (ISO/IEC/IEEE 29119-4)", () => {
  describe("Faixa 1 (1 a 10 km)", () => {
    test("CT-01: Limite inferior da Faixa 1", () => {
      expect(calcularTaxaEntrega(1)).toBe(5.00);
    });

    test("CT-02: Valor intermediário da Faixa 1", () => {
      expect(calcularTaxaEntrega(5)).toBe(5.00);
    });

    test("CT-03: Limite superior da Faixa 1", () => {
      expect(calcularTaxaEntrega(10)).toBe(5.00);
    });
  });

  describe("Faixa 2 (11 a 50 km)", () => {
    test("CT-04: Limite inferior da Faixa 2", () => {
      expect(calcularTaxaEntrega(11)).toBe(15.00);
    });

    test("CT-05: Limite superior da Faixa 2", () => {
      expect(calcularTaxaEntrega(50)).toBe(15.00);
    });
  });

  describe("Faixa 3 (51 a 100 km)", () => {
    test("CT-06: Limite inferior da Faixa 3", () => {
      expect(calcularTaxaEntrega(51)).toBe(30.00);
    });

    test("CT-07: Limite superior da Faixa 3", () => {
      expect(calcularTaxaEntrega(100)).toBe(30.00);
    });
  });

  describe("Entradas Inválidas", () => {
    test("CT-08: Distância menor que o limite mínimo permitido", () => {
      expect(() => calcularTaxaEntrega(0.9)).toThrow("DistanciaInvalidaException");
    });

    test("CT-09: Distância maior que o limite máximo permitido", () => {
      expect(() => calcularTaxaEntrega(100.1)).toThrow("DistanciaInvalidaException");
    });
  });
});
