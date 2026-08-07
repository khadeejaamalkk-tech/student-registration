import { Component } from '@angular/core';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [CommonModule,FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class StudentComponent {
  students: Student[]= [];
  constructor(private studentService:StudentService){
    this.students=this.studentService.getStudents();
  }
  newStudent:Student= {
    id:0,
    name: '',
    age:0,
    gender:'',
    course:'',
    email:'',
    phone:''
  };
  registerStudent(){
    if(this.newStudent.name.trim() ==''){
      alert("please enter a name")
      return;
    }
    
    this.studentService.addStudent({...this.newStudent});
    this.newStudent={
      id:0,
      name:'',
      age:0,
      gender:'',
      course:'',
      email:'',
      phone:''
    }
  }
  deleteStudent(id:number){
    this.studentService.deleteStudent(id);
    this.students=this.studentService.getStudents();
  }
  isEditing: boolean=false;
  editingStudentId:number | null=null;
  editStudent(student:Student){
        this.isEditing=true;
        this.editingStudentId =student.id;
        this.newStudent={...student}; 
  }
  updateStudent(){
    if(this.editingStudentId !== null){
      this.studentService.UpdateStudent(
        this.editingStudentId,
        this.newStudent
      );
      this.students= this.studentService.getStudents();
      this.isEditing=false;
      this.editingStudentId= null;
      this.newStudent={
        id:0,
        name:'',
        age:0,
        gender:'',
        course:'',
        email:'',
        phone:''

      };
    }
  }
  cancelEdit(){
    this.isEditing= false;
    this.editingStudentId= null;
    this.newStudent={
      id:0,
      name:'',
      age:0,
      gender:'',
      course:'',
      email:'',
      phone:''
    };
  }
  searchText:string='';
  getFliteredStudents(): Student[]{
    if(this.searchText.trim() == ''){
      return this.students;
    }
    return this.students.filter(student =>
    student.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
 

}
