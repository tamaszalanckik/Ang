import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-timezone',
  imports: [],
  templateUrl: './timezone.html',
  styleUrl: './timezone.scss',
})
export class Timezone {
  @Input() zone!:string;
  @Input() flag!:boolean;

  @Output() socket = new EventEmitter<{"zone": string}>();

  time!: string;
  isDisabled: boolean = false;

  constructor(){
    this.refresh();    
  }

  refresh(){
    this.time = new Date().toLocaleString("en-US", {timeZone: this.zone});
  }

  makethisfamous(){
    this.isDisabled = true;
    this.socket.emit({
      "zone": this.zone
    });
  }
}
