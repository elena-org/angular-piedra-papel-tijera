import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TranslateMovePipe } from './pipes/translate-move.pipe';


enum Move {
  Rock = 'Rock',
  Paper = 'Paper',
  Scissors = 'Scissors'
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, MatIconModule, TranslateMovePipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  options: Move[] = [Move.Rock, Move.Paper, Move.Scissors];
  playerChoice: Move | null = null;
  computerChoice: Move | null = null;
  result: string | null = null;

  play(choice: Move): void {
    this.playerChoice = choice;
    this.computerChoice = this.options[Math.floor(Math.random() * 3)];
    this.result = this.getResult(this.playerChoice, this.computerChoice);
  }

  getResult(player: Move, computer: Move): string {
    if (player === computer) return 'Empate';

    const winCombos: [Move, Move][] = [
      [Move.Rock, Move.Scissors],
      [Move.Paper, Move.Rock],
      [Move.Scissors, Move.Paper]
    ];

    const playerWins = winCombos.some(([p, c]) => p === player && c === computer);
    return playerWins ? '¡Has ganado!' : 'Has perdido';
  }

  reset(): void {
    this.playerChoice = null;
    this.computerChoice = null;
    this.result = null;
  }
}
