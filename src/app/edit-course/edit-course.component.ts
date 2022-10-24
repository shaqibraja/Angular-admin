import { Component, OnInit } from '@angular/core';
import { FormArray , FormControl , FormBuilder ,Validators } from '@angular/forms';
import { ActivatedRoute,Router } from '@angular/router';
import { StudentsService } from '../students.service';

@Component({
  selector: 'app-edit-course',
  templateUrl: './edit-course.component.html',
  styleUrls: ['./edit-course.component.css']
})
export class EditCourseComponent implements OnInit {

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
      duration:['', Validators.required],
      course_start_date:['', Validators.required],
      course_completion:['', Validators.required],
      hobbyField:new FormControl(this.data),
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
      this.studend_id = this.url.snapshot.params['id'];
      
      if(this.studend_id>0){
        this.studentsService.getSingleCourseData(this.studend_id).subscribe((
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
    this.studentsService.editCourses(this.addForm.value).subscribe(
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
  