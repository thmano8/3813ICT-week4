import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import  { Router } from '@angular/router';


@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit { //OnInit is an interface that defines a lifecycle hook - runs when profile component is loaded
  user :any;
  constructor (private router: Router) {}

  ngOnInit() {

    const userData = localStorage.getItem('user');
    if (userData) {
      this.user = JSON.parse(userData);
    }
    else{
      this.router.navigate(['/login']);
    }
  }
  saveProfile() {
    localStorage  .setItem('user', JSON.stringify(this.user));
    alert('Profile saved successfully!');

}
}

