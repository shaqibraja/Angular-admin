import { Component, OnInit } from '@angular/core';
import { FormArray , FormControl , FormBuilder ,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentsService } from '../students.service';
@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent implements OnInit {

  imageSrc: string = '';
  addForm:any;
  HobbyList:any=["Cricket","Movie","Tv","Magazin","Reading"];
  HobbyArray:any[]=[];
  vals='';
  data = this.vals.split(',');
  constructor(private formBuilder : FormBuilder , private router : Router , private studentsService : StudentsService) { 
  
  this.addForm = this.formBuilder.group({
	  first_name:['', Validators.required],
	  last_name:['', Validators.required],
	  email:['', Validators.required],
	  password:['', Validators.required],
	  hobbyField:new FormControl(this.data),
	  gender:['', Validators.required],
	  country:['', Validators.required],
	  file: new FormControl('', [Validators.required]),
      fileSource: new FormControl('', [Validators.required])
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
	this.studentsService.createNotification(this.addForm.value).subscribe(
	(data:any)=>
	{
		this.router.navigate(['/list-notification']);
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
