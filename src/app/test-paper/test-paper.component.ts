import { Component, OnInit,ViewChild } from '@angular/core';
import { FormArray , FormControl , FormBuilder ,Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentsService } from '../students.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import * as XLSX from 'xlsx';
import { FileSaverService } from 'ngx-filesaver';
@Component({
  selector: 'app-test-paper',
  templateUrl: './test-paper.component.html',
  styleUrls: ['./test-paper.component.css']
})
export class TestPaperComponent implements OnInit {

  students:any;
  fileName= 'ExcelSheet.xlsx';
  imageSrc: string = '';
  addForm:any;
  HobbyList:any=["Cricket","Movie","Tv","Magazin","Reading"];
  HobbyArray:any[]=[];
  vals='';
  data = this.vals.split(',');
  constructor(private formBuilder : FormBuilder , private router : Router , private studentsService : StudentsService,private fileSaver:FileSaverService) { 
  
  this.addForm = this.formBuilder.group({
	  first_name:['', Validators.required],
	  last_name:['', Validators.required],
	  email:['', Validators.required],
	  password:['', Validators.required],
	  hobbyField:new FormControl(this.data),
	  gender:['', Validators.required],
	  country:['', Validators.required],
	  file: new FormControl('', [Validators.required]),
      fileSource: new FormControl('', [Validators.required])
  })
  
  }
  
  
  
/* Start */
displayedColumns = ['first_name','image','add_date','id'];
  dataSource!:MatTableDataSource<any>;
  @ViewChild('paginator') paginator!:MatPaginator;
  @ViewChild(MatSort) matSort!:MatSort;
   
 
   ngOnInit(): void {
     
   this.getAllProducts();
   
   }
   getAllProducts(){
    this.studentsService.getTestPaper()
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
/*End */


deleteStudent(student:any){
  this.studentsService.deleteTestPaper(student.id)
    .subscribe({
      next:(res)=>{
        alert("Ptoduct Deleted Successfully");
        this.getAllProducts();
      },
      error:()=>{
        alert("Error While Deleting Product");
      }
    })
  }
  
onsubmit(){
 	console.log(this.addForm.value);
	this.studentsService.createTestPaper(this.addForm.value).subscribe(
	(data:any)=>
	{
    alert("Ptoduct Added Successfully");
        this.getAllProducts();
		//this.router.navigate(['/test-paper']);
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
