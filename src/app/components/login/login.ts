import { Component, AfterViewInit, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GoogleAuthService } from '../../google-auth-service';

declare var google: any;

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="login-container">
      <div class="login-box">
        <div class="logo-section">
          <h1>🌍 Yuva Sangam</h1>
          <h2>Feedback Form</h2>
        </div>
        
        <p>Sign in with your Google account to share your valuable feedback</p>
        
        <div id="googleSignInButton" class="google-button"></div>
        
        <p class="info-text">Your feedback helps us improve the programme</p>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-family: 'Inter', sans-serif;
    }
    
    .login-box {
      background: white;
      padding: 60px 40px;
      border-radius: 15px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      text-align: center;
      max-width: 400px;
      width: 100%;
    }
    
    .logo-section {
      margin-bottom: 30px;
    }
    
    .logo-section h1 {
      font-size: 2.5rem;
      color: #333;
      margin: 0 0 10px 0;
    }
    
    .logo-section h2 {
      font-size: 1.2rem;
      color: #667eea;
      margin: 0;
      font-weight: 500;
    }
    
    p {
      color: #666;
      margin: 15px 0;
      line-height: 1.6;
    }
    
    .info-text {
      font-size: 0.9rem;
      color: #999;
      margin-top: 20px;
    }
    
    ::ng-deep #googleSignInButton {
      display: flex;
      justify-content: center;
      margin: 30px 0;
    }
    
    ::ng-deep .g_id_signin > div {
      margin: 0 auto;
    }
  `]
})
export class LoginComponent implements OnInit, AfterViewInit {
  constructor(
    private authService: GoogleAuthService,
    private router: Router
  ) {}

  ngOnInit() {
    // Subscribe to auth changes and redirect
    this.authService.isAuthenticated().subscribe(isAuth => {
      if (isAuth) {
        this.router.navigate(['/feedback']);
      }
    });
  }

  ngAfterViewInit() {
    // Render the Google Sign-In button
    setTimeout(() => {
      this.authService.renderButton('googleSignInButton');
    }, 100);
  }
}