import { Component } from '@angular/core';
import { ApiService } from './api.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  loginbtn:boolean;
  logoutbtn:boolean;
  constructor(private dataservice:ApiService){
   dataservice.getLoggedInName.subscribe(name=>this.changeName(name));
   if(this.dataservice.isLoggedIn()){
    console.log("loggedin");
    this.loginbtn=false;
    this.logoutbtn=true;

   }else{
    this.loginbtn=true;
    this.logoutbtn=false;
   }

  }

  private changeName(name:boolean):void{
   this.logoutbtn=name;
   this.loginbtn = !name;
  }
  logout(){
    console.log("logout");
    this.dataservice.deleteToken();
    window.location.href = window.location.href;
  } 


}
