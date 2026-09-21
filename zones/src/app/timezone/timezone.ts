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

  @Output() zoneing = new EventEmitter<{"zone": string}>();

  time!: string;
  isDisabled: boolean = false;

  constructor(){
    this.refresh();
  }
  
  ngOnInit(){
    if(this.zone && this.zone.includes("Europe/Budapest")){
      this.isDisabled = true;
    }
  }

  refresh(){
    this.time = new Date().toLocaleString("en-US", {timeZone: this.zone});
  }

  makethisfamous(){
    this.zoneing.emit({
      "zone": this.zone
    });
  }
}
