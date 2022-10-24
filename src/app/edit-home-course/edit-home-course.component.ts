import { Component, OnInit } from '@angular/core';
import { FormArray , FormControl , FormBuilder ,Validators } from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
import { StudentsService } from '../students.service';
@Component({
  selector: 'app-edit-home-course',
  templateUrl: './edit-home-course.component.html',
  styleUrls: ['./edit-home-course.component.css']
})
export class EditHomeCourseComponent implements OnInit {

  image:any;

imageSrc: string = '';
  addForm:any;
  HobbyList:any=["Cricket","Movie","Tv","Magazin","Reading"];
  HobbyArray:any[]=[];
  vals='';
  data = this.vals.split(',');
  studend_id : any;
  
  constructor(private formBuilder : FormBuilder , private router : Router , private studentsService : StudentsService,private url : ActivatedRoute) { 
  
  this.addForm = this.formBuilder.group({
	  id:[],
    course_name:['', Validators.required],
	  description:['', Validators.required],
	  file: new FormControl,
      fileSource: new FormControl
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
	  this.studend_id = this.url.snapshot.params['id'];
	  if(this.studend_id>0){
		  this.studentsService.getSingleHomeCourse(this.studend_id).subscribe((
		  (data:any)=>{
			 this.image = data.image;
         console.log(this.image);
			  this.addForm.patchValue(data);
		  }
		  ))
	  }
	  
	  //console.log(this.studend_id);
	  this.setAuthorized(this.data)
  }

onEdit(){
 	console.log(this.addForm.value);
	this.studentsService.editHomeCourse(this.addForm.value).subscribe(
	(data:any)=>
	{
		this.router.navigate(['/list-home-course']);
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