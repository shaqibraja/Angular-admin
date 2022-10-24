import { Component, OnInit } from '@angular/core';
import { StudentsService } from '../students.service';

@Component({
  selector: 'app-server-pagination',
  templateUrl: './server-pagination.component.html',
  styleUrls: ['./server-pagination.component.css']
})
export class ServerPaginationComponent implements OnInit {

  students: any;

  constructor(private studentservice : StudentsService) { }

  ngOnInit(): void {
    this.studentservice.getStudents().subscribe(

      (data:any)=>{
       // console.log(data);
        this.students = data;
      }
    )
  }

  

}
