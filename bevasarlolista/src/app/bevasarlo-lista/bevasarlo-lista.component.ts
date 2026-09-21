import { Component } from '@angular/core';
import { TetelComponent } from './tetel/tetel.component';

@Component({
  selector: 'app-bevasarlo-lista',
  imports: [TetelComponent],
  templateUrl: './bevasarlo-lista.component.html',
  styleUrl: './bevasarlo-lista.component.scss',
})
export class BevasarloListaComponent {

  tetelek = [
    {
      "nev": "kenyér",
      "cel": 5,
      "darab": 0
    },
    {
      "nev": "ASD",
      "cel": 2,
      "darab": 0
    },
    {
      "nev": "pálinka",
      "cel": 10,
      "darab": 0
    }
  ]

  kesz(message: { "nev": string, "darab": number }):void {
    for (const element of this.tetelek){
      if(element.nev == message.nev){
        element.darab = message.darab;
      }
    }
  }
}
