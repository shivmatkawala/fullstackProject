import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { ResourceLoader } from '@angular/compiler';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent {

  // first_name: string = '';
  // last_name: string = '';
  // email: string = '';
  // password: string = '';

  constructor(private authService: AuthService){}
  users: any[] = [];

  getAllUsers(){
    this.authService.getUsers()
    .subscribe({
      next: (res) => {
        this.users = res;
        console.log("Users fetched:", this.users);
      },
      error: (err) =>{
        console.error(err)
      }
    })
  }
}
