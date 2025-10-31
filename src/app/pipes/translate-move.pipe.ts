import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'translateMove',
  standalone: true
})
export class TranslateMovePipe implements PipeTransform {
  transform(value: string | null): string {
    if (!value) return ''; // 👈 controla null o undefined

    switch (value) {
      case 'Rock': return 'Piedra';
      case 'Paper': return 'Papel';
      case 'Scissors': return 'Tijera';
      default: return value;
    }
  }
}
