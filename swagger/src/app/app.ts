import { Component, inject, signal } from '@angular/core';
import { Biz } from '../interface/biz';
import { BizServ } from '../service/BizServ';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  
}
