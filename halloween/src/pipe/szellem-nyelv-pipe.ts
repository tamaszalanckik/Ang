import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'szellemNyelv',
  pure: true,
})
export class SzellemNyelvPipe implements PipeTransform {
  private vowelsHigh: string[] = ["e", "é", "i", "í", "ü", "ű", "ö", "ő"]
  private vowelsLow: string[] = ["a", "á", "u", "ú", "o", "ó"]

  transform(value: string, ijesztesSzint: "kicsi" | "nagy" = "kicsi"): string {
    let high = ijesztesSzint == "kicsi" ? '👻' : '🧟';
    let low = ijesztesSzint == "nagy" ? '🧟' : '👻';

    let returnValue = "";

    let i = 0;
    while(i < value.length){
      const current = value[i];
      if(ijesztesSzint == "kicsi" && this.vowelsLow.includes(current)) returnValue += low;
      else if (ijesztesSzint == "nagy" && this.vowelsHigh.includes(current)) returnValue += high;
      else returnValue += value[i];
      i++;
    }

    return returnValue;
  }
}
