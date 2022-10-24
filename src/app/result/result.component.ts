import { Component, OnInit } from '@angular/core';
import { FormArray , FormControl , FormBuilder ,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentsService } from '../students.service';
@Component({
  selector: 'app-result',
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.css']
})
export class ResultComponent implements OnInit {

 
  imageSrc: string = '';
  addForm:any;
  name:any;
  phone:any;
  email:any;
  message:any;
  add_date:any;
  studend_id:any;
  HobbyList:any=["Cricket","Movie","Tv","Magazin","Reading"];
  HobbyArray:any[]=[];
  vals='';
  data:any;
  constructor(private formBuilder : FormBuilder , private router : Router , private studentsService : StudentsService) { 
  
  this.addForm = this.formBuilder.group({
	  student_id:['', Validators.required],
	  test_name:['', Validators.required],
	  marks:['', Validators.required],
	  hobbyField:new FormControl(this.data),
	  gender:['', Validators.required],
	  country:['', Validators.required],
	  file: new FormControl('', []),
      fileSource: new FormControl('', [Validators.required])
  })
  
  }
  
  get authorizedArray(){
	return this.addForm.get("hobbyField") as FormArray;  
  }
  
  
  
  parse(){
	  const result=this.HobbyList.map(
	  (x:any,index:any) => (this.HobbyArray[index].value ? x : null)
	  ).filter((x:any)=>x);
	  return result.length>0?result:null
  }
  
  ngOnInit(): void {
    
	  this.studentsService.getStudentInformation().subscribe((
		  (data:any)=>{
			 this.data = data;
         console.log(data);
        }
        ))
    

  }

onsubmit(){
 	console.log(this.addForm.value);
	this.studentsService.createResult(this.addForm.value).subscribe(
	(data:any)=>
	{
		this.router.navigate(['/list-result']);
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
