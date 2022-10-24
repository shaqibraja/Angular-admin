import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { first } from 'rxjs';
import { ExceluploadService } from '../excelupload.service';

@Component({
  selector: 'app-excelupload',
  templateUrl: './excelupload.component.html',
  styleUrls: ['./excelupload.component.css']
})
export class ExceluploadComponent implements OnInit {
  data:any;
form:FormGroup;
  message: any;
  constructor(public fb: FormBuilder, 
    public excelUploadService:ExceluploadService) { 
    this.form = this.fb.group({
      image: [null]
    })
  }

  ngOnInit(): void {
  }

  uploadFile(event:any){
     const file = event.target.files ? event.target.files[0] : '';
     //console.log(file);
     
     this.form.patchValue({
      image:file
     });  
     this.form.get('image')?.updateValueAndValidity()
  }
  submitImage(){
    //console.log("Hello");
    
    this.excelUploadService.imageUpload(this.form.value.image).subscribe(data=>{
        //this.route.navigate(['list-student']);
        console.log(data);
        if(data.success){
          this.message = data.success;  
        }else{
          this.message = data.failed; 
        }
      },
      error=>{
      });
  
  }
}
