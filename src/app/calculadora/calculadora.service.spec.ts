import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  it('calculates addition, subtraction, multiplication, and division', () => {
    const cases = [
      { first: '8', operator: '+', second: '3', expected: '11' },
      { first: '8', operator: '−', second: '3', expected: '5' },
      { first: '8', operator: '×', second: '3', expected: '24' },
      { first: '8', operator: '÷', second: '2', expected: '4' },
    ] as const;

    for (const testCase of cases) {
      const calculator = new CalculadoraService();
      calculator.inputDigit(testCase.first);
      calculator.chooseOperator(testCase.operator);
      calculator.inputDigit(testCase.second);
      calculator.calculate();

      expect(calculator.display()).toBe(testCase.expected);
    }
  });

  it('reports division by zero and clears the error', () => {
    const calculator = new CalculadoraService();
    calculator.inputDigit('9');
    calculator.chooseOperator('÷');
    calculator.inputDigit('0');
    calculator.calculate();

    expect(calculator.display()).toBe('Error');
    expect(calculator.errorMessage()).toBe('No se puede dividir entre cero.');

    calculator.clear();

    expect(calculator.display()).toBe('0');
    expect(calculator.errorMessage()).toBe('');
  });
});
