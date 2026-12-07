import { Component, inject } from '@angular/core';
import { Auth } from '../../service/auth';

@Component({
  imports: [],
  selector: 'app-regist',
  styleUrl: './regist.component.scss',
  templateUrl: './regist.component.html',
})
export class RegistComponent {
  private readonly service = inject(Auth);
}