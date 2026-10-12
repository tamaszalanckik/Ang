import { Component, signal } from '@angular/core';
import { Robot } from '../components/robot/robot';

@Component({
  imports: [Robot],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('robots');

  public feedCount: number = 0;

  public switch: boolean = true;

  public buttonTitle(){
    return !this.switch ? "Robot Létrehozása" : "Robot Megsemmisítése";
  }

  public Switch(bool: boolean){
    this.switch = bool;
  }

  public feed(){
    this.feedCount++;
  }
}
