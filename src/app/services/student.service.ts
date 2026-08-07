import { Injectable } from '@angular/core';
import { Student } from '../models/student';


@Injectable({
    providedIn:'root'
})
export class StudentService {
    students: Student[] =[
        {
            id:1,
            name:'Liya',
            age:21,
            gender:'Female',
            course:'MCA',
            email:'liya@gmail.com',
            phone:'906666987'
        }

    ];
    constructor(){
        this.loadStudents();
    }
    getStudents(): Student[]{
        return this.students;
    }
    addStudent(student: Student){
        const nextId = Math.max(...this.students.map(s => s.id),0)+1;
        student.id=nextId;
        this.students.push({...student});
        this.saveStudents();
    }
    deleteStudent(id: number){
        this.students=this.students.filter(student => student.id != id);
        this.saveStudents();
    }
    UpdateStudent(id:number,updatedStudent: Student){
        const index=this.students.findIndex(student => student.id === id);
        if(index != -1){
        this.students[index] = {...updatedStudent};
        this.saveStudents();
        }
    }
    saveStudents(){
        localStorage.setItem(
            'students',
            JSON.stringify(this.students)
        );
    }
     loadStudents(){
    const data = localStorage.getItem('students');
    if(data){
      this.students=JSON.parse(data);
    }
  }

    
}
