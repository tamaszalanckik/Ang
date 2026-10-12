import { Component, Input } from '@angular/core';
import { Student } from './student/student';

@Component({
  selector: 'app-class',
  imports: [Student],
  templateUrl: './class.html',
  styleUrl: './class.scss',
})
export class Class {
  @Input() currentClass!: string;
  @Input() classTeacherName!: string;
  @Input() students!: Students[];

  gradeAdd(person: {name: string, newGrade: number}){
    for(const item of this.students){
      if(item.name == person.name){
        item.grades.push(person.newGrade);
      }
    }
  }

  missing(person: { name: string, missing: boolean }){
    for(const item of this.students){
      if(item.name == person.name){
        item.missing = person.missing;
      }
    }
  }
}

export interface Students {
  name: string,
  grades: number[], 
  missing: boolean
} 