import { Component, OnInit } from '@angular/core'; 
import { FormGroup, FormControl, FormArray, FormBuilder, Validators } from '@angular/forms'  
import { Router } from '@angular/router';
import { StudentsService } from '../students.service';   
@Component({
  selector: 'app-add-more',
  templateUrl: './add-more.component.html',
  styleUrls: ['./add-more.component.css']
})
export class AddMoreComponent implements OnInit {

  name = 'Angular';  
    
  productForm: FormGroup;  
     
  constructor(private fb:FormBuilder, private router : Router , private studentsService : StudentsService) {  
     
    this.productForm = this.fb.group({  
      name:['', Validators.required], 
      qtya:['', Validators.required], 
      pricea:['', Validators.required], 
      quantities: this.fb.array([]) ,  
    });  
  }  
    
  quantities() : FormArray {  
    return this.productForm.get("quantities") as FormArray  
  }  
     
  newQuantity(): FormGroup {  
    return this.fb.group({  
      qty: '',  
      price: '',  
    })  
  }  
     
  addQuantity() {  
    this.quantities().push(this.newQuantity());  
  }  
     
  removeQuantity(i:number) {  
    this.quantities().removeAt(i);  
  }  
     
  onSubmit() {  
    
	this.studentsService.addMorePre(this.productForm.value).subscribe(
	(data:any)=>
	{
		this.router.navigate(['/list-Addmore']);
	},
	error=>{
		alert(error);
	});

    //console.log(this.productForm.value);  
  }  

  ngOnInit(): void {
	 
  }

}