import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { BookListComponent } from './book-list/book-list.component';
import { BookAeComponent } from './book-ae/book-ae.component';
import { MemberListComponent } from './member-list/member-list.component';
import { MemberAeComponent } from './member-ae/member-ae.component';
import { RentalFormComponent } from './rental-form/rental-form.component';
import { RentalAeComponent } from './rental-ae/rental-ae.component';
import { HomeComponent } from './home/home.component';
const routes: Routes = [
 { path: '', redirectTo: '/home', pathMatch: 'full' }, // default route
  { path: 'home', component: HomeComponent },
  { path: 'books', component: BookListComponent },
  { path: 'books/add', component: BookAeComponent },
  { path: 'members', component: MemberListComponent },
  { path: 'members/add', component: MemberAeComponent },
  { path: 'rentals', component: RentalFormComponent },
  { path: 'rentals/add', component: RentalAeComponent },
  { path: '**', redirectTo: '/home' } // fallback for unknown routes
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
