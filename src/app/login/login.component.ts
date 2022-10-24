import { Component, OnInit } from '@angular/core';
import {FormGroup,FormBuilder,Validators,NgForm} from '@angular/forms'
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
import {first} from 'rxjs/operators'
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  angForm:FormGroup
  constructor(
    private fb:FormBuilder, private dataService : ApiService,private router:Router
  ) { 
    this.angForm=this.fb.group({
     email:['',[Validators.required,Validators.minLength(1),Validators.email]],
     password:['',Validators.required]
    });
  }
  postdata(angForm:any){
   
   
   this.dataService.userLogin(angForm.value.email,angForm.value.password)
   .pipe(first())
   .subscribe(
    (data:any)=>{
     console.log(data.status);
     if(data.status==true){
      //alert("test");
     // const redirect = this.dataService.redirectUrl ? this.dataService.redirectUrl : '/dashboard';
      this.router.navigate(['/add-student']);
    }
    },
    error=>{
      alert("USerName Or Password is Incorrect");
    }
   )

  }
  ngOnInit(): void {
  }

}
