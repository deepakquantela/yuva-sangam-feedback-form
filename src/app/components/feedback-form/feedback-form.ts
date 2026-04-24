import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GoogleAuthService } from '../../google-auth-service';
import { AppsScriptService } from '../../app-script-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './feedback-form.html',
  styleUrls: ['./feedback-form.css'],
})
export class FeedbackForm implements OnInit, OnDestroy {

  feedbackForm: FormGroup;

  userName = '';
  userEmail = '';
  userPicture = '';

  isSubmitting = false;
  showSuccess = false;

  logoutTimer: any;
  showProfileMenu = false;

  aspects = [
    'Tourism',
    'Culture & Traditions',
    'Development & Governance',
    'People-to-People Connect',
    'Technology & Innovation'
  ];

  constructor(
    private fb: FormBuilder,
    private authService: GoogleAuthService,
    private appsScriptService: AppsScriptService,
    private router: Router
  ) {
    this.feedbackForm = this.fb.group({
      experience: ['', Validators.required],
      expectation: ['', Validators.required],
      understanding: ['', Validators.required],
      impact: ['', Validators.required],
      improvement: ['', Validators.required],
      location: ['', Validators.required],
      latitude: [''],
      longitude: [''],
      areaName: [''],

      Tourism: ['', Validators.required],
      'Culture & Traditions': ['', Validators.required],
      'Development & Governance': ['', Validators.required],
      'People-to-People Connect': ['', Validators.required],
      'Technology & Innovation': ['', Validators.required]
    });
  }

  ngOnInit() {
    this.authService.getUser().subscribe(user => {
      if (user) {
        this.userName = user.name;
        this.userEmail = user.email;
        this.userPicture = user.picture;
      }
    });

    window.addEventListener('beforeunload', this.handleUnload);
  }

  // ======================
  // SUBMIT
  // ======================
  onSubmit() {
    if (this.feedbackForm.invalid) {
      this.feedbackForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const data = this.feedbackForm.value;

    const finalJson = {
      name: this.userName,
      email: this.userEmail,
      experience: data.experience,
      expectation: data.expectation,
      understanding: data.understanding,
      location: {
        lat: data.latitude,
        lng: data.longitude,
        neighbourhood: data.areaName
      },
      feedback: {
        impact: data.impact,
        improvement: data.improvement
      },
      ratings: this.aspects.reduce((acc: any, aspect: string) => {
        acc[aspect] = data[aspect];
        return acc;
      }, {}),
      timestamp: new Date().toISOString()
    };

    this.appsScriptService.submitFeedback(finalJson)
      .then(() => {

       setTimeout(() => {
  this.isSubmitting = false;

  setTimeout(() => {
    this.showSuccess = true;

    this.logoutTimer = setTimeout(() => {
      this.forceLogout();
    }, 2000);

    this.feedbackForm.reset();

  }, 200); // small delay for smooth UX

}, 2000);

      });
  }

  // ======================
  // LOGOUT
  // ======================
  forceLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  logout() {
    this.showProfileMenu = false;
    this.forceLogout();
  }

  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }

  handleUnload = () => {
    this.authService.logout();
  };

  ngOnDestroy() {
    window.removeEventListener('beforeunload', this.handleUnload);
    clearTimeout(this.logoutTimer);
  }
}