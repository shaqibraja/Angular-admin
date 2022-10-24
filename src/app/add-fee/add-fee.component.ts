import { Component, OnInit } from '@angular/core';
import { FormArray , FormControl , FormBuilder ,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentsService } from '../students.service';

@Component({
  selector: 'app-add-fee',
  templateUrl: './add-fee.component.html',
  styleUrls: ['./add-fee.component.css']
})
export class AddFeeComponent implements OnInit {

  imageSrc: string = '';
  addForm:any;
  add_date:any;
  studend_id:any;
  vals='';
  data:any;
  constructor(private formBuilder : FormBuilder , private router : Router , private studentsService : StudentsService) { 
  
  this.addForm = this.formBuilder.group({
	  student_id:['', Validators.required],
	  fee_details:['', Validators.required],
	  file: new FormControl('', [Validators.required]),
      fileSource: new FormControl('', [Validators.required])
  })
  
  }
  
  
  
  
  
  ngOnInit(): void {
    
	  this.studentsService.getStudentInformation().subscribe((
		  (data:any)=>{
			 this.data = data;
        // console.log(data);
        }
        ))
    

  }

onsubmit(){
 	console.log(this.addForm.value);
	this.studentsService.createFee(this.addForm.value).subscribe(
	(data:any)=>
	{
		this.router.navigate(['/list-fee']);
	},
	error=>{
		alert(error);
	});
 }
 

 

}
