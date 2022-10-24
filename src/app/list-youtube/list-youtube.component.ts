import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { StudentsService } from '../students.service';
import * as XLSX from 'xlsx';
import { FileSaverService } from 'ngx-filesaver';

@Component({
  selector: 'app-list-youtube',
  templateUrl: './list-youtube.component.html',
  styleUrls: ['./list-youtube.component.css']
})
export class ListYoutubeComponent implements OnInit {

  students:any;
  fileName= 'ExcelSheet.xlsx';
  
 
  displayedColumns = ['title','youtube_link','id'];
  dataSource!:MatTableDataSource<any>;
  @ViewChild('paginator') paginator!:MatPaginator;
  @ViewChild(MatSort) matSort!:MatSort;
   constructor(private studentservice:StudentsService,private fileSaver:FileSaverService) { }
 
   ngOnInit(): void {
     
   this.getAllProducts();
   }
   
   getAllProducts(){
   this.studentservice.getYoutubeData()
   .subscribe({
     next:(res)=>{
       this.dataSource = new MatTableDataSource(res);
       console.log(this.dataSource.filteredData);
       this.dataSource.paginator = this.paginator;
       this.dataSource.sort = this.matSort;
     },
     error:(err)=>{
       alert("Error While Fetching Records");
     }
   })
 }
 
 
   
 
   applyFilter(event: Event) {
     const filterValue = (event.target as HTMLInputElement).value;
     this.dataSource.filter = filterValue.trim().toLowerCase();
 
     if (this.dataSource.paginator) {
       this.dataSource.paginator.firstPage();
     }
   }
 
 
   exportexcel(): void
   {
     /* pass here the table id */
     let element = document.getElementById('excel-table');
     const ws: XLSX.WorkSheet =XLSX.utils.table_to_sheet(element);
     /* generate workbook and add the worksheet */
     const wb: XLSX.WorkBook = XLSX.utils.book_new();
     XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
     /* save to file */  
     XLSX.writeFile(wb, this.fileName);
   }
 
   excelExport(){
   const EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
     const EXCEL_EXTENSION = '.xlsx';
   const worksheet = XLSX.utils.json_to_sheet(this.dataSource.filteredData);
   const workbook = {
     Sheets:{
       'testingSheet':worksheet
     },
     SheetNames:['testingSheet']
   }
   const excelBuffer = XLSX.write(workbook,{bookType:'xlsx',type:'array'});
   const blobData = new Blob([excelBuffer],{type:EXCEL_TYPE});
   this.fileSaver.save(blobData,"demoFile")
   }
 
 }
 