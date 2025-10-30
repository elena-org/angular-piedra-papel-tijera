import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  opciones = ['Piedra', 'Papel', 'Tijera'];
  eleccionUsuario: string | null = null;
  eleccionIA: string | null = null;
  resultado: string | null = null;

  jugar(opcion: string) {
    this.eleccionUsuario = opcion;
    this.eleccionIA = this.opciones[Math.floor(Math.random() * 3)];

    if (this.eleccionUsuario === this.eleccionIA) {
      this.resultado = 'Empate 🤝';
    } else if (
      (this.eleccionUsuario === 'Piedra' && this.eleccionIA === 'Tijera') ||
      (this.eleccionUsuario === 'Papel' && this.eleccionIA === 'Piedra') ||
      (this.eleccionUsuario === 'Tijera' && this.eleccionIA === 'Papel')
    ) {
      this.resultado = '¡Ganaste! 🎉';
    } else {
      this.resultado = 'Perdiste 😢';
    }
  }

  reiniciar() {
    this.eleccionUsuario = null;
    this.eleccionIA = null;
    this.resultado = null;
  }
}
