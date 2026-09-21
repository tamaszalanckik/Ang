import { Component, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EventEmitter } from 'stream';

@Component({
  selector: 'app-alma',
  imports: [FormsModule],
  templateUrl: './alma.component.html',
  styleUrl: './alma.component.scss',
})
export class AlmaComponent {
  @Input() subtitle = "alma";

  @Output() titleClick = new EventEmitter();

  public title: string;
  public sign: string;
  public asd!: string;

  constructor(){
    this.title = "almalmalmalmalmalmalmalmalmalmalmalmalmalmalma";
    this.sign = "ez egy feeeel";
  }

  public modify() : void{
    this.sign = "ez egy nem tolt img";
  }

  public onClickTitle() : void{
    this.titleClick.emit(this.sign);
  }
}
