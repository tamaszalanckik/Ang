import { Component } from '@angular/core';
import { Timezone } from './timezone/timezone';

@Component({
  selector: 'app-root',
  imports: [Timezone],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  change(type: {"zone": string}){
    
  }
}