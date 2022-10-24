import { EventEmitter, Injectable, Output } from '@angular/core';
import { HttpClient ,HttpParams} from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  redirectUrl!:string;

  baseUrl:string = "http://localhost/apicreate/crudapi/newcrud/";

  //baseUrl:string = "https://rbcareerinstitute.com/apicreate/";
  //http://rbcareerinstitute.com/apicreate/adminloginapi.php

  @Output() getLoggedInName:EventEmitter<any> = new EventEmitter();

  constructor(private http:HttpClient) { }
  public userLogin(email:any,password:any){
   return this.http.post<any>(this.baseUrl+'adminloginapi.php',{email,password})
   .pipe(map(users=>{
    console.log(users.email);
    this.setToken(users.email);
     this.getLoggedInName.emit(true);
     return users;
   }

   ))

  }
  setToken(token :string){
     localStorage.setItem('token',token);
  }

  getToken(){
    
    return localStorage.getItem('token');
  }
deleteToken(){
  localStorage.removeItem('token');
}

isLoggedIn(){
  const usertoken = this.getToken();
  //console.log(usertoken);
  if(usertoken!= null){
    
    return true;

  }
  console.log(usertoken);
  return false;
}

}
