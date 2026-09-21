import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-tetel',
  imports: [],
  templateUrl: './tetel.component.html',
  styleUrl: './tetel.component.scss',
})
export class TetelComponent {
  @Input() nev:string="tétel";
  @Input() cel:number=5;
  @Input() darab:number = 0;

  @Output() kesz=new EventEmitter<{ "nev": string, "darab": number }>()

  novel() {
    if (this.darab<this.cel) {
      this.darab++;
      this.kesz.emit(
        {
          "nev": this.nev, 
          "darab": this.darab
        }
      );
    }
  }
}
