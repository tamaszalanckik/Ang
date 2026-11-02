import { Component, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { SzellemNyelvPipe } from '../pipe/szellem-nyelv-pipe';
import { Zseblampa } from '../directive/zseblampa';

@Component({
  imports: [UpperCasePipe, SzellemNyelvPipe, Zseblampa],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('halloween');
}
