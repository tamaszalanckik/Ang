import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-smartlamp',
  imports: [FormsModule],
  templateUrl: './smartlamp.html',
  styleUrl: './smartlamp.scss',
})
export class Smartlamp {
  @Input() name!: string;
  @Input() brightness!: number;

  @Output() socket = new EventEmitter<{"name": string, "brightness": number, "turn": boolean}>();

  turn: boolean = true;

  turning(){
    this.turn = !this.turn;

    this.socket.emit({"name": this.name, "brightness": this.brightness, "turn": this.turn});
  }
}