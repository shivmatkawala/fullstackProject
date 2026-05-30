import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  first_name: string = '';
  last_name: string = '';
  email: string = '';
  password: string = '';
  constructor(private authService: AuthService){}
  signup(){
    const payload ={
      first_name: this.first_name,
      last_name: this.last_name,
      email: this.email,
      password: this.password
    };

    this.authService.signup(payload)
    .subscribe({
      next: (res) => {
        console.log("User Created..!")
      },
      error: (err) => {
        console.error(err)
      }
    })
  }
}
