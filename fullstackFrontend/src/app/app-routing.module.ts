import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignupComponent } from './signup/signup.component';
import { UsersComponent } from './users/users.component';

const routes: Routes = [
  { path: "signup", component: SignupComponent, pathMatch: "full" },
  { path: "", redirectTo: "signup", pathMatch: "full" },
  { path: "all_users", component: UsersComponent, pathMatch:"full"}
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
