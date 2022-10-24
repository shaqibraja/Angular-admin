import { Component, OnInit } from '@angular/core';
import { FormArray , FormControl , FormBuilder ,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentsService } from '../students.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent implements OnInit {

  imageSrc: string = '';
  addForm:any;
  add_date:any;
  studend_id:any;
  vals='';
  data:any;
  constructor(private formBuilder : FormBuilder , private router : Router , private studentsService : StudentsService) { 
  
  this.addForm = this.formBuilder.group({
	  email:['', Validators.required],
	  password:['', Validators.required],
	  file: new FormControl('', [Validators.required]),
      fileSource: new FormControl('', [Validators.required])
  })
  
  }
  
  
  
  
  
  ngOnInit(): void {
    
	  
  }

onsubmit(){
 	console.log(this.addForm.value);
	this.studentsService.changePasswordadmin(this.addForm.value).subscribe(
	(data:any)=>
	{
    alert("Password Has Been Changed Succcessfully");
		//this.router.navigate(['/']);
	},
	error=>{
		alert(error);
	});
 }
 

 

}
