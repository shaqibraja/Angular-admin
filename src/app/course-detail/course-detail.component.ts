import { Component, OnInit } from '@angular/core';
import { FormArray , FormControl , FormBuilder ,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentsService } from '../students.service';

@Component({
  selector: 'app-course-detail',
  templateUrl: './course-detail.component.html',
  styleUrls: ['./course-detail.component.css']
})
export class CourseDetailComponent implements OnInit {

  imageSrc: string = '';
  addForm:any;
  HobbyList:any=["Cricket","Movie","Tv","Magazin","Reading"];
  HobbyArray:any[]=[];
  vals='';
  data = this.vals.split(',');
  constructor(private formBuilder : FormBuilder , private router : Router , private studentsService : StudentsService) { 
  
  this.addForm = this.formBuilder.group({
	  course_name:['', Validators.required],
	  duration:['', Validators.required],
	  course_start_date:['', Validators.required],
	  hobbyField:new FormControl(this.data),
	  course_completion:['', Validators.required],
	  fees:['', Validators.required],
    student_benefit:['', Validators.required],
    course_description:['', Validators.required],
	 
  })
  
  }
  
  get authorizedArray(){
	return this.addForm.get("hobbyField") as FormArray;  
  }
  
  setAuthorized(data:string[]){
	  this.HobbyArray = this.HobbyList.map((x:any)=>({
		 name:x,
         value:data.indexOf(x) >=0 		 
	  }))
  }
  
  parse(){
	  const result=this.HobbyList.map(
	  (x:any,index:any) => (this.HobbyArray[index].value ? x : null)
	  ).filter((x:any)=>x);
	  return result.length>0?result:null
  }
  
  ngOnInit(): void {
	  this.setAuthorized(this.data)
  }

onsubmit(){
 	console.log(this.addForm.value);
	this.studentsService.createcourse(this.addForm.value).subscribe(
	(data:any)=>
	{
		this.router.navigate(['/list-cousre-Detail']);
	},
	error=>{
		alert(error);
	});
 }
 
 get f(){
    return this.addForm.controls;
  }

 

}
