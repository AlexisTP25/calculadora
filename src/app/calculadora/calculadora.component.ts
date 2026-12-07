import { Component, inject } from '@angular/core';
import { CalculadoraService } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  protected readonly calculator = inject(CalculadoraService);

  protected readonly buttons = [
    { label: '7', type: 'digit' },
    { label: '8', type: 'digit' },
    { label: '9', type: 'digit' },
    { label: '÷', type: 'operator' },
    { label: '4', type: 'digit' },
    { label: '5', type: 'digit' },
    { label: '6', type: 'digit' },
    { label: '×', type: 'operator' },
    { label: '1', type: 'digit' },
    { label: '2', type: 'digit' },
    { label: '3', type: 'digit' },
    { label: '−', type: 'operator' },
    { label: 'C', type: 'clear' },
    { label: '0', type: 'digit' },
    { label: '=', type: 'equals' },
    { label: '+', type: 'operator' },
  ] as const;

  protected pressButton(label: string, type: string): void {
    if (type === 'digit') {
      this.calculator.inputDigit(label);
    } else if (type === 'operator') {
      this.calculator.chooseOperator(label as '+' | '−' | '×' | '÷');
    } else if (type === 'equals') {
      this.calculator.calculate();
    } else {
      this.calculator.clear();
    }
  }
}
