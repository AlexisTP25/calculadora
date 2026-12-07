import { Injectable, signal } from '@angular/core';

type Operator = '+' | '−' | '×' | '÷';

@Injectable({
  providedIn: 'root',
})
export class CalculadoraService {
  readonly display = signal('0');
  readonly errorMessage = signal('');

  private firstOperand: number | null = null;
  private operator: Operator | null = null;
  private waitingForOperand = false;

  inputDigit(digit: string): void {
    if (this.errorMessage()) {
      this.clear();
    }

    const currentDisplay = this.display();
    this.display.set(
      this.waitingForOperand || currentDisplay === '0'
        ? digit
        : currentDisplay + digit,
    );
    this.waitingForOperand = false;
  }

  chooseOperator(operator: Operator): void {
    if (this.errorMessage()) {
      return;
    }

    const currentValue = Number(this.display());

    if (this.operator && !this.waitingForOperand) {
      const result = this.performOperation(
        this.firstOperand ?? currentValue,
        currentValue,
        this.operator,
      );
      if (result === null) {
        return;
      }
      this.displayResult(result);
    } else if (this.firstOperand === null) {
      this.firstOperand = currentValue;
    }

    this.firstOperand = Number(this.display());
    this.operator = operator;
    this.waitingForOperand = true;
  }

  calculate(): void {
    if (this.operator === null || this.firstOperand === null) {
      return;
    }

    const secondOperand = Number(this.display());
    const result = this.performOperation(
      this.firstOperand,
      secondOperand,
      this.operator,
    );
    if (result === null) {
      return;
    }

    this.displayResult(result);
    this.firstOperand = null;
    this.operator = null;
    this.waitingForOperand = true;
  }

  clear(): void {
    this.display.set('0');
    this.errorMessage.set('');
    this.firstOperand = null;
    this.operator = null;
    this.waitingForOperand = false;
  }

  private performOperation(
    firstOperand: number,
    secondOperand: number,
    operator: Operator,
  ): number | null {
    if (operator === '÷' && secondOperand === 0) {
      this.display.set('Error');
      this.errorMessage.set('No se puede dividir entre cero.');
      this.firstOperand = null;
      this.operator = null;
      this.waitingForOperand = true;
      return null;
    }

    switch (operator) {
      case '+':
        return firstOperand + secondOperand;
      case '−':
        return firstOperand - secondOperand;
      case '×':
        return firstOperand * secondOperand;
      case '÷':
        return firstOperand / secondOperand;
    }
  }

  private displayResult(result: number): void {
    const roundedResult = Number(result.toPrecision(12));
    this.display.set(Object.is(roundedResult, -0) ? '0' : String(roundedResult));
  }
}
