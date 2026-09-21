import { Component } from '@angular/core';
import { Class } from './class/class';

@Component({
  selector: 'app-root',
  imports: [Class],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  students = [
    {
      "name": "asd",
      "grades": [1, 2, 2, 2],
      "missing": false
    },
    {
      "name": "asd1",
      "grades": [1, 3, 3, 3],
      "missing": false
    },
    {
      "name": "asd2",
      "grades": [1, 2, 2, 2, 2, 3, 5, 5, 5],
      "missing": false
    },
    {
      "name": "asd3",
      "grades": [1, 5, 5, 5],
      "missing": false
    }
  ]

  studentss = [
    {
      "name": "asdasd",
      "grades": [1, 2, 2, 2],
      "missing": false
    },
    {
      "name": "asd1asd",
      "grades": [1, 3, 3, 3],
      "missing": false
    },
    {
      "name": "asd2asd",
      "grades": [1, 2, 2, 2, 2, 3, 5, 5, 5],
      "missing": false
    },
    {
      "name": "asd3asd",
      "grades": [1, 5, 5, 5],
      "missing": false
    }
  ]
}
