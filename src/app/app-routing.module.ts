import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddStudentsComponent } from './add-students/add-students.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './login/login.component';
import { GuardGuard } from './guard.guard';
import { ListStudentsComponent } from './list-students/list-students.component';
import { EditStudentsComponent } from './edit-students/edit-students.component';
import { ExceluploadComponent } from './excelupload/excelupload.component';
import { ServerPaginationComponent } from './server-pagination/server-pagination.component';
import { CourseDetailComponent } from './course-detail/course-detail.component';
import { ListCourseDetailsComponent } from './list-course-details/list-course-details.component';
import { EditCourseComponent } from './edit-course/edit-course.component';
import { RegisteredStudentComponent } from './registered-student/registered-student.component';
import { NotificationComponent } from './notification/notification.component';
import { ListNotificatioComponent } from './list-notificatio/list-notificatio.component';
import { ResultComponent } from './result/result.component';
import { ListResultComponent } from './list-result/list-result.component';
import { TestPaperComponent } from './test-paper/test-paper.component';
import { GallaryComponent } from './gallary/gallary.component';
import { ListGallaryComponent } from './list-gallary/list-gallary.component';
import { ListSliderComponent } from './list-slider/list-slider.component';
import { EditSliderComponent } from './edit-slider/edit-slider.component';
import { HomeCourseComponent } from './home-course/home-course.component';
import { EditHomeCourseComponent } from './edit-home-course/edit-home-course.component';
import { ListMarqueeComponent } from './list-marquee/list-marquee.component';
import { EditListMarqueeComponent } from './edit-list-marquee/edit-list-marquee.component';
import { ListTeacherComponent } from './list-teacher/list-teacher.component';
import { EditTeacherComponent } from './edit-teacher/edit-teacher.component';
import { ListYoutubeComponent } from './list-youtube/list-youtube.component';
import { EditYoutubeComponent } from './edit-youtube/edit-youtube.component';
import { ListAboutComponent } from './list-about/list-about.component';
import { EditAboutComponent } from './edit-about/edit-about.component';
import { AddFeeComponent } from './add-fee/add-fee.component';
import { ListFeeComponent } from './list-fee/list-fee.component';
import { EditFeeComponent } from './edit-fee/edit-fee.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { AddMoreComponent } from './add-more/add-more.component';
import { EditAddmoreComponent } from './edit-addmore/edit-addmore.component';
import { ListAddmoreComponent } from './list-addmore/list-addmore.component';

const routes: Routes = [
  
  {path:'' , component:DashboardComponent,canActivate: [GuardGuard]},
  {path:'add-student' , component:AddStudentsComponent ,canActivate: [GuardGuard]},
  {path:'list-student' , component:ListStudentsComponent ,canActivate: [GuardGuard]},
  {path:'edit/:id' , component:EditStudentsComponent ,canActivate: [GuardGuard]},
  {path:'excelupload' , component:ExceluploadComponent ,canActivate: [GuardGuard] },
  {path:'serverpagination' , component:ServerPaginationComponent ,canActivate: [GuardGuard] },
  {path:'cousreDetail' , component:CourseDetailComponent ,canActivate: [GuardGuard] },
  {path:'list-cousre-Detail' , component:ListCourseDetailsComponent ,canActivate: [GuardGuard] },
  {path:'edit-course/:id' , component:EditCourseComponent ,canActivate: [GuardGuard]},
  {path:'enquiry' , component:RegisteredStudentComponent ,canActivate: [GuardGuard]},
  {path:'notification' , component:NotificationComponent ,canActivate: [GuardGuard]},
  {path:'list-notification' , component:ListNotificatioComponent ,canActivate: [GuardGuard]},
  {path:'result' , component:ResultComponent ,canActivate: [GuardGuard]},
  {path:'list-result' , component:ListResultComponent ,canActivate: [GuardGuard]},
  {path:'test-paper' , component:TestPaperComponent ,canActivate: [GuardGuard]},
  {path:'gallary' , component:GallaryComponent ,canActivate: [GuardGuard]},
  {path:'list-gallary' , component:ListGallaryComponent ,canActivate: [GuardGuard]},
  {path:'slideredit/:id' , component:EditSliderComponent ,canActivate: [GuardGuard]},
  {path:'list-slider' , component:ListSliderComponent ,canActivate: [GuardGuard]},
  {path:'list-home-course' , component:HomeCourseComponent ,canActivate: [GuardGuard]},
  {path:'edithomecourse/:id' , component:EditHomeCourseComponent ,canActivate: [GuardGuard]},
  {path:'list-marquee' , component:ListMarqueeComponent ,canActivate: [GuardGuard]},
  {path:'edi-marquee/:id' , component:EditListMarqueeComponent ,canActivate: [GuardGuard]},
  {path:'list-teacher' , component:ListTeacherComponent ,canActivate: [GuardGuard]},
  {path:'edit-teacher/:id' , component:EditTeacherComponent ,canActivate: [GuardGuard]},
  {path:'list-youtube' , component:ListYoutubeComponent ,canActivate: [GuardGuard]},
  {path:'edit-youtube/:id' , component:EditYoutubeComponent ,canActivate: [GuardGuard]},
  {path:'list-about' , component:ListAboutComponent ,canActivate: [GuardGuard]},
  {path:'edit-about/:id' , component:EditAboutComponent ,canActivate: [GuardGuard]},
  {path:'add-fee' , component:AddFeeComponent ,canActivate: [GuardGuard]},
  {path:'list-fee' , component:ListFeeComponent ,canActivate: [GuardGuard]},
  {path:'change-password' , component:ChangePasswordComponent ,canActivate: [GuardGuard]},
  {path:'edit-fee/:id' , component:EditFeeComponent ,canActivate: [GuardGuard]},
  {path:'add-more' , component:AddMoreComponent ,canActivate: [GuardGuard]},
  {path:'edit-addmore/:id' , component:EditAddmoreComponent ,canActivate: [GuardGuard]},
  {path:'list-Addmore' , component:ListAddmoreComponent ,canActivate: [GuardGuard]},
  {path:'signin' , component:LoginComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
