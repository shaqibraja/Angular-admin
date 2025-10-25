import { Component, OnInit } from '@angular/core'; 
import { FormGroup, FormControl, FormArray, FormBuilder, Validators } from '@angular/forms'  
import { Router } from '@angular/router';
import { StudentsService } from '../students.service';  
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-addmore',
  templateUrl: './edit-addmore.component.html',
  styleUrls: ['./edit-addmore.component.css']
})
export class EditAddmoreComponent implements OnInit {
  studend_id:any;
  name = 'Angular';  
    
  productForm: FormGroup;  
           
  constructor(private fb:FormBuilder, private router : Router , private studentsService : StudentsService,private url : ActivatedRoute) {  
     
    this.productForm = this.fb.group({  
      id:[],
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
    
	this.studentsService.editddMorePre(this.productForm.value).subscribe(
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
	 
    this.studend_id = this.url.snapshot.params['id'];
    if(this.studend_id>0){
      this.studentsService.getaddMorePre(this.studend_id).subscribe((
      (data:any)=>{
      console.log(data.products);
      var products = data.products;
      for(let i in products){
        let product = products[i]; 
        this.quantities().push(this.fb.group({  
          qty: product.qty,  
          price: product.price,  
        }));
        console.log(product.price)
      }
        this.productForm.patchValue(data);
      }
      ))
    }
    
    //console.log(this.studend_id);
    //this.setAuthorized(this.data)


  }

}