import { Component, inject, signal } from '@angular/core';
import { TractService } from '../services/tract-service';
import { TractInterface } from '../interfaces/tract-interface';
import { HttpErrorResponse } from '@angular/common/http';
import { Nav } from '../components/nav/nav';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Nav, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
}
