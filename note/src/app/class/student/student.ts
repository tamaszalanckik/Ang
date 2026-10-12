import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.scss',
})
export class Student {
  @Input() name!: string;
  @Input() grades!: number[];
  @Input() missing!: boolean;

  @Output() writeGrade = new EventEmitter<{ name: string, newGrade: number }>();
  @Output() missHasChanged = new EventEmitter<{ name: string, missing: boolean }>();

  averageGrade!: number;

  newGrade!: number;
  backgroundColor: string = "grey";

  ngOnInit(): void {
    this.averageGrade = this.getAverage();

    this.backgroundColor = this.missing ? "grey" : "white";
  }

  getAverage(): number{
    let sum = 0;

    let i = 0;
    while(i < this.grades.length){
      sum += this.grades[i];
      i++;
    }

    return sum / this.grades.length;
  }

  addGrade(): void{
    this.grades.push(this.newGrade);

    this.writeGrade.emit({ name: this.name, newGrade: this.newGrade });

    this.averageGrade = this.getAverage();
  }

  changeMiss(){
    this.missing = !this.missing;
    this.missHasChanged.emit({ name: this.name, missing: this.missing });

    this.backgroundColor = this.missing ? "grey" : "white";
  }
}
