import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `<router-outlet></router-outlet>`
})
export class App implements OnInit {

  ngOnInit() {
    // Check if user is already logged in
    // const savedUser = localStorage.getItem('googleUser');
    // if (savedUser) {
    //   window.location.href = '/feedback';
    // }
  }
}