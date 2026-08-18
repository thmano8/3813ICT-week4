import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; //need this for html
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email: string = "";
  password: string = "";
  errorMessage: string ="";

  users = [
        {email: "mira@example.com", password: "123"},
        {email: "jason@example.com", password: "456"},
        {email: "user@example.com", password: "789"},

    ];

    constructor (private router: Router) {}
    login() {

        const match= this.users.find 
        (user => user.email === this.email && user.password === this.password);

        if (match) {
          this.router.navigate(['/profile']);   
        } else {
            this.errorMessage = "Invalid email or password";
        }   

    }
    
} 
  


