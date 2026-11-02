import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titkosito',
  pure: true,
})
export class TitkositoPipe implements PipeTransform {
  private vowel: string[] = ["a", "á", "e", "é", "o", "ó", "ö", "ő", "ü", "ű", "u", "ú"];

  transform(value: string, encyrpt: boolean = false): string {
    return encyrpt ? this.reverse(value) : value.toUpperCase();
  }

  private reverse(value: string): string {
    let returnValue = "";
    
    let i = value.length-1;
    while(i >= 0){
      const current = value[i];
      returnValue += this.vowel.includes(current) ? "👻" : current;
      i--;
    }

    return returnValue;
  }
}
