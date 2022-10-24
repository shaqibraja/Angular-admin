import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExceluploadService {

  constructor(private http: HttpClient) { }

  imageUpload(csvFile:File):Observable<any>{
   //var formData:any = new FormData();
   var formData:any = new FormData();
   formData.append("fileToUpload",csvFile);
   //return this.http.post<any>('http://localhost/apicreate/crudapi/newcrud/csvuplaod.php',formData);
   return this.http.post<any>('http://127.0.0.1:8000/api/import-user',formData);
  }
}
