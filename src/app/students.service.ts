import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { Students } from './students';

@Injectable({
  providedIn: 'root'
})
export class StudentsService {

  constructor(private http:HttpClient) { }
  //http://127.0.0.1:8000/api/getdata 
  baseUrl:string='http://localhost/apicreate/crudapi/newcrud/';

  //baseUrllaravellocal:string='http://127.0.0.1:8000/api/';
  baseUrllaravellocal:string='http://127.0.0.1:8000/api/';
  //baseUrllaravel:string='http://127.0.0.1:8000/api/';
  baseUrllaravel:string='http://127.0.0.1:8000/api/';

getStudents(){
	
	return this.http.get<Students[]>(this.baseUrllaravel+'getdata');
}
getCourse(){
	
	return this.http.get<Students[]>(this.baseUrllaravel+'getcoursedata');
}

getSingleStudent(id:any){
	
	//return this.http.get<Students[]>(this.baseUrl+'fetchsingle.php?id='+id);
	return this.http.get<Students[]>(this.baseUrllaravel+'getdatas/'+id);
}

getSingleCourseData(id:any){
	
	//return this.http.get<Students[]>(this.baseUrl+'fetchsingle.php?id='+id);
	return this.http.get<Students[]>(this.baseUrllaravel+'getcoursedatas/'+id);
}

deleteStudents(id:any){
	 //return this.http.get(this.baseUrl+'delete_api.php?id='+id);
	   return this.http.get(this.baseUrllaravel+'delete/'+id);
}
createStudents(student:any){
	//return this.http.post(this.baseUrl+'create_api.php',student);
	return this.http.post(this.baseUrllaravel+'savedata',student);
}
editStudents(student:any){
	//return this.http.post(this.baseUrl+'update_api.php',student);
	return this.http.post(this.baseUrllaravel+'updatedata',student);
}

editCourses(course:any){
	//return this.http.post(this.baseUrl+'update_api.php',student);
	return this.http.post(this.baseUrllaravel+'updateCoursedata',course);
}

createcourse(course:any){
	//return this.http.post(this.baseUrl+'create_api.php',student);
	return this.http.post(this.baseUrllaravel+'save-course-detail',course);
}
getStudentInformation(){
	
	return this.http.get<Students[]>(this.baseUrllaravel+'studentInformationData');
}

createNotification(student:any){
	//return this.http.post(this.baseUrl+'create_api.php',student);
	return this.http.post(this.baseUrllaravel+'importNotification',student);
}

getNotification(){
	
	return this.http.get<Students[]>(this.baseUrllaravel+'getNotification');
}

deleteNotification(id:any){
	//return this.http.get(this.baseUrl+'delete_api.php?id='+id);
	  return this.http.get(this.baseUrllaravel+'deleteNotification/'+id);
}
createResult(student:any){
	//return this.http.post(this.baseUrl+'create_api.php',student);
	return this.http.post(this.baseUrllaravel+'importResult',student);
}

getResult(){
	
	return this.http.get<Students[]>(this.baseUrllaravel+'apigetResult');
}
deleteResult(id:any){
	//return this.http.get(this.baseUrl+'delete_api.php?id='+id);
	  return this.http.get(this.baseUrllaravel+'deleteResult/'+id);
}

createTestPaper(student:any){
	//return this.http.post(this.baseUrl+'create_api.php',student);
	return this.http.post(this.baseUrllaravel+'importTestPaper',student);
}

getTestPaper(){
	
	return this.http.get<Students[]>(this.baseUrllaravel+'apiTestPaper');
}

deleteTestPaper(id:any){
	//return this.http.get(this.baseUrl+'delete_api.php?id='+id);
	  return this.http.get(this.baseUrllaravel+'deleteTestPaper/'+id);
}

createGallary(student:any){
	//return this.http.post(this.baseUrl+'create_api.php',student);
	return this.http.post(this.baseUrllaravel+'saveGallarydata',student);
}
getGallary(){
	
	return this.http.get<Students[]>(this.baseUrllaravel+'apigetGallary');
}
deleteGallary(id:any){
	//return this.http.get(this.baseUrl+'delete_api.php?id='+id);
	  return this.http.get(this.baseUrllaravel+'deleteGallary/'+id);
}

getSliderData(){
	
	return this.http.get<Students[]>(this.baseUrllaravel+'getSliderData');
}

editSlider(student:any){
	//return this.http.post(this.baseUrl+'update_api.php',student);
	return this.http.post(this.baseUrllaravel+'updateSliderdata',student);
}


getSingleSlider(id:any){
	
	//return this.http.get<Students[]>(this.baseUrl+'fetchsingle.php?id='+id);
	return this.http.get<Students[]>(this.baseUrllaravel+'getSliderdatas/'+id);
}

gethomeCourseData(){
	
	return this.http.get<Students[]>(this.baseUrllaravellocal+'gethomeCourseData');
}

getSingleHomeCourse(id:any){
	
	//return this.http.get<Students[]>(this.baseUrl+'fetchsingle.php?id='+id);
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getSingleHomeCourse/'+id);
}

editHomeCourse(student:any){
	//return this.http.post(this.baseUrl+'update_api.php',student);
	return this.http.post(this.baseUrllaravellocal+'editHomeCourse',student);
}

getsliderNotData(){
	
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getMarqueeData');
}
getSingleslidNot(id:any){
	
	//return this.http.get<Students[]>(this.baseUrl+'fetchsingle.php?id='+id);
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getSingleslidNot/'+id);
}
editslideNot(student:any){
	//return this.http.post(this.baseUrl+'update_api.php',student);
	return this.http.post(this.baseUrllaravellocal+'editslideNot',student);
}
getTeacherData(){
	
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getteacherData');
}
getSingleTeacher(id:any){
	
	//return this.http.get<Students[]>(this.baseUrl+'fetchsingle.php?id='+id);
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getSingleTeacher/'+id);
}
editTeacher(student:any){
	//return this.http.post(this.baseUrl+'update_api.php',student);
	return this.http.post(this.baseUrllaravellocal+'editTeacher',student);
}
getYoutubeData(){
	
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getyoutubeData');
}
getSingleYoutube(id:any){
	
	//return this.http.get<Students[]>(this.baseUrl+'fetchsingle.php?id='+id);
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getSingleYoutube/'+id);
}
editYoutube(student:any){
	//return this.http.post(this.baseUrl+'update_api.php',student);
	return this.http.post(this.baseUrllaravellocal+'editYoutube',student);
}
getAboutData(){
	
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getaboutData');
}
getSingleAbout(id:any){
	
	//return this.http.get<Students[]>(this.baseUrl+'fetchsingle.php?id='+id);
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getSingleAbout/'+id);
}
editAbout(student:any){
	//return this.http.post(this.baseUrl+'update_api.php',student);
	return this.http.post(this.baseUrllaravellocal+'editAbout',student);
}
createFee(student:any){
	//return this.http.post(this.baseUrl+'create_api.php',student);
	return this.http.post(this.baseUrllaravellocal+'createFee',student);
}
getfee(){
	
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getfee');
}
deletefee(id:any){
	//return this.http.get(this.baseUrl+'delete_api.php?id='+id);
	  return this.http.get(this.baseUrllaravellocal+'deletefee/'+id);
}

deleteRegStudent(id:any){
	//return this.http.get(this.baseUrl+'delete_api.php?id='+id);
	  return this.http.get(this.baseUrllaravellocal+'deleteRegStudent/'+id);
}
changePasswordadmin(student:any){
	//return this.http.post(this.baseUrl+'create_api.php',student);
	return this.http.post(this.baseUrllaravellocal+'changePasswordadmin',student);
}

addMorePre(student:any){
	//return this.http.post(this.baseUrl+'create_api.php',student);
	return this.http.post(this.baseUrllaravellocal+'addMorePre',student);
}
getaddMorePre(id:any){
	
	//return this.http.get<Students[]>(this.baseUrl+'fetchsingle.php?id='+id);
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getaddMorePre/'+id);
}
getAddmore(){
	
	return this.http.get<Students[]>(this.baseUrllaravellocal+'getAddmore');
}
editddMorePre(student:any){
	//return this.http.post(this.baseUrl+'update_api.php',student);
	return this.http.post(this.baseUrllaravellocal+'editddMorePre',student);
}


}
