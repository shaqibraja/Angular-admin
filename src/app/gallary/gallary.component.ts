import { Component, OnInit } from '@angular/core';
import { FormArray , FormControl , FormBuilder ,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentsService } from '../students.service';
@Component({
  selector: 'app-gallary',
  templateUrl: './gallary.component.html',
  styleUrls: ['./gallary.component.css']
})
export class GallaryComponent implements OnInit {

  imageSrc: string = '';
  addForm:any;
  
  data:any;
  constructor(private formBuilder : FormBuilder , private router : Router , private studentsService : StudentsService) { 
  
  this.addForm = this.formBuilder.group({
	  first_name:['', Validators.required],
	  
	  file: new FormControl('', [Validators.required]),
      fileSource: new FormControl('', [Validators.required])
  })
  
  }
 
  
  
  ngOnInit(): void {
	 
  }

onsubmit(){
 	console.log(this.addForm.value);
	this.studentsService.createGallary(this.addForm.value).subscribe(
	(data:any)=>
	{
		this.router.navigate(['/list-gallary']);
	},
	error=>{
		alert(error);
	});
 }
 
 get f(){
    return this.addForm.controls;
  }
onFileChange(event:any) {
    const reader = new FileReader();
    
    if(event.target.files && event.target.files.length) {
      const [file] = event.target.files;
      reader.readAsDataURL(file);
    
      reader.onload = () => {
   
        this.imageSrc = reader.result as string;
     
        this.addForm.patchValue({
          fileSource: reader.result
        });
   
      };
   
    }
  } 
 

}
