import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'varazsero',
})
export class VarazseroPipe implements PipeTransform {
  transform(value: number): string {
    if(value < 40) return "[Ero: XX] 🔴 Gyenge főzet";
    if(value < 80) return "[Ero: XX] 🔴 Veszélyes anyag";
    return "[Ero: XX] 🔴 ☠️ HALÁLOS MÁGIA ☠";
  }
}