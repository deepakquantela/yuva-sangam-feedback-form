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
  <div class="glass-card">

    <div class="logo-section">
      <h1>🌍 Yuva Sangam</h1>
      <h2>Feedback Form</h2>
    </div>

    <p class="subtitle">
      Sign in with your Google account to share your valuable feedback
    </p>
//
    <div id="googleSignInButton" class="google-button">
    <button (click)="manualLogin()" class="fallback-btn">
  Continue with Google
</button>
    </div>

    <p class="info-text">
      Your feedback helps us improve the programme
    </p>

  </div>
</div>
  `,
  styles: [`
   /* ===== GLOBAL ===== */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Inter', sans-serif;
}

/* ===== BACKGROUND ===== */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;

  background: linear-gradient(
    135deg,
    #667eea 0%,
    #764ba2 50%,
    #ff7eb3 100%
  );

  padding: 20px;
}

/* ===== GLASS CARD ===== */
.glass-card {
  width: 100%;
  max-width: 420px;

  padding: 40px 30px;

  border-radius: 20px;

  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);

  border: 1px solid rgba(255, 255, 255, 0.2);

  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.25);

  text-align: center;

  transition: all 0.3s ease;
}

/* Hover effect (desktop only) */
@media (hover: hover) {
  .glass-card:hover {
    transform: translateY(-5px);
    box-shadow:
      0 12px 40px rgba(0, 0, 0, 0.3);
  }
}

/* ===== LOGO ===== */
.logo-section h1 {
  font-size: 2.2rem;
  margin-bottom: 5px;
  color: #fff;
}

.logo-section h2 {
  font-size: 1.1rem;
  color: #e0e7ff;
  font-weight: 500;
}

/* ===== TEXT ===== */
.subtitle {
  margin: 20px 0;
  color: #f1f5f9;
  font-size: 0.95rem;
  line-height: 1.6;
}

.info-text {
  margin-top: 25px;
  font-size: 0.8rem;
  color: #cbd5f5;
}

/* ===== GOOGLE BUTTON ===== */
#googleSignInButton {
  display: flex;
  justify-content: center;
  margin: 25px 0;
  min-height: 50px;
}

/* iOS/Safari specific fixes */
@supports (-webkit-touch-callout: none) {
  #googleSignInButton {
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }
  
  #googleSignInButton div {
    -webkit-appearance: none;
  }
}

/* ===== RESPONSIVE DESIGN ===== */

/* 📱 Mobile */
@media (max-width: 480px) {
  .glass-card {
    padding: 30px 20px;
    border-radius: 15px;
  }

  .logo-section h1 {
    font-size: 1.8rem;
  }

  .subtitle {
    font-size: 0.9rem;
  }

  #googleSignInButton {
    overflow: visible;
    -webkit-overflow-scrolling: touch;
  }
}

/* 💻 Tablet */
@media (min-width: 481px) and (max-width: 768px) {
  .glass-card {
    max-width: 450px;
  }
}

/* 🖥️ Large screens */
@media (min-width: 1200px) {
  .glass-card {
    max-width: 500px;
    padding: 50px;
  }

  .logo-section h1 {
    font-size: 2.5rem;
  }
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

//   async ngAfterViewInit() {
//   await this.authService.waitForGoogleReady();
//   this.authService.renderButton('googleSignInButton');
// }

manualLogin() {
  if (typeof google !== 'undefined') {
    google.accounts.id.prompt(); // fallback popup
  }
}

async ngAfterViewInit() {
  await this.authService.waitForGoogleReady();

  // iOS fix: delay rendering slightly
  setTimeout(() => {
    this.authService.renderButton('googleSignInButton');
  }, 500);
}
}