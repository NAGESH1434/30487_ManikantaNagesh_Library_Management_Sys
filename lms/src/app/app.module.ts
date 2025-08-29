import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BookListComponent } from './book-list/book-list.component';
import { BookAeComponent } from './book-ae/book-ae.component';
import { MemberListComponent } from './member-list/member-list.component';
import { MemberAeComponent } from './member-ae/member-ae.component';
import { RentalFormComponent } from './rental-form/rental-form.component';
import { RentalAeComponent } from './rental-ae/rental-ae.component';
import { HomeComponent } from './home/home.component';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    AppComponent,
    BookListComponent,
    BookAeComponent,
    MemberListComponent,
    MemberAeComponent,
    RentalFormComponent,
    RentalAeComponent,
    HomeComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
