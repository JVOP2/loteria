import { Component } from '@angular/core';

@Component({
  selector: 'app-megas',
  templateUrl: './megas.component.html',
  styleUrl: './megas.component.css'
})
export class MegasComponent {
  numbers: string = '';
  bets: number = 6;
  betNum: number[] = [];
  drawNum: number[] = [];
  message: string = '';
  hits: number = 0;

  // Gera 6 números sorteados únicos de 1 a 60
  draw(): void {
    this.drawNum = [];
    while (this.drawNum.length < 6) {
      const num = Math.floor(Math.random() * 60) + 1;
      if (!this.drawNum.includes(num)) {
        this.drawNum.push(num);
      }
    }
    this.drawNum.sort((a, b) => a - b);
  }

  // Valida a aposta do usuário
  validateBet(): boolean {
    this.betNum = [];
    
    if (!this.numbers.trim()) {
      this.message = 'Digite os números da sua aposta!';
      return false;
    }

    const betNumbers = this.numbers.split(',').map(n => n.trim());
    
    for (const numStr of betNumbers) {
      const num = parseInt(numStr);
      if (isNaN(num) || num < 1 || num > 60) {
        this.message = 'Digite apenas números entre 1 e 60, separados por vírgula!';
        return false;
      }
      this.betNum.push(num);
    }

    if (this.betNum.length < 6 || this.betNum.length > 10) {
      this.message = 'A aposta deve ter entre 6 e 10 números!';
      return false;
    }

    if (this.betNum.length !== this.bets) {
      this.message = `Você selecionou ${this.bets} números, mas digitou ${this.betNum.length}!`;
      return false;
    }

    if (new Set(this.betNum).size !== this.betNum.length) {
      this.message = 'Não é permitido números repetidos!';
      return false;
    }

    return true;
  }

  // Verifica quantos números foram acertados
  checkResults(): void {
    this.message = '';
    this.hits = 0;

    if (!this.validateBet()) {
      return;
    }

    this.draw();
    
    for (const betNumber of this.betNum) {
      if (this.drawNum.includes(betNumber)) {
        this.hits++;
      }
    }

    this.message = `Você acertou ${this.hits} número${this.hits !== 1 ? 's' : ''}!`;
    
    if (this.hits === 6) {
      this.message += ' 🎉 SENA! Parabéns!';
    } else if (this.hits === 5) {
      this.message += ' 🎊 QUINA!';
    } else if (this.hits === 4) {
      this.message += ' 🎈 QUADRA!';
    }
  }
}
