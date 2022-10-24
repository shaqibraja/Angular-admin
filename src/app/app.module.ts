import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AddStudentsComponent } from './add-students/add-students.component';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { EditStudentsComponent } from './edit-students/edit-students.component';
import { ListStudentsComponent } from './list-students/list-students.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatTableModule} from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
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
@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    AddStudentsComponent,
    SidebarComponent,
    LoginComponent,
    EditStudentsComponent,
    ListStudentsComponent,
    ExceluploadComponent,
    ServerPaginationComponent,
    CourseDetailComponent,
    ListCourseDetailsComponent,
    EditCourseComponent,
    RegisteredStudentComponent,
    NotificationComponent,
    ListNotificatioComponent,
    ResultComponent,
    ListResultComponent,
    TestPaperComponent,
    GallaryComponent,
    ListGallaryComponent,
    ListSliderComponent,
    EditSliderComponent,
    HomeCourseComponent,
    EditHomeCourseComponent,
    ListMarqueeComponent,
    EditListMarqueeComponent,
    ListTeacherComponent,
    EditTeacherComponent,
    ListYoutubeComponent,
    EditYoutubeComponent,
    ListAboutComponent,
    EditAboutComponent,
    AddFeeComponent,
    ListFeeComponent,
    EditFeeComponent,
    ChangePasswordComponent,
    AddMoreComponent,
    EditAddmoreComponent,
    ListAddmoreComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
