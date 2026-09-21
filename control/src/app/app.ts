import { Component } from '@angular/core';
import { Smartlamp } from './smartlamp/smartlamp';

@Component({
  selector: 'app-root',
  imports: [Smartlamp],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  things = [
    {
      "name": "first",
      "brightness": 43
    },
    {
      "name": "first1",
      "brightness": 80
    },
    {
      "name": "first2",
      "brightness": 70
    },
    {
      "name": "first3",
      "brightness": 20
    }
  ]

  count: number = 4;

  change(event: {"name": string, "brightness": number, "turn": boolean}){
    event.turn ? this.count += 1 : this.count -= 1; 

    for (const thing of this.things){
      if(thing.name == event.name){
        thing.brightness = event.brightness;
      }
    }
  }
}
