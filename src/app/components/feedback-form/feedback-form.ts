import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GoogleAuthService } from '../../google-auth-service';
import { AppsScriptService } from '../../app-script-service';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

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

  locationLoading = false;

  constructor(
    private fb: FormBuilder,
    private authService: GoogleAuthService,
    private appsScriptService: AppsScriptService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.feedbackForm = this.fb.group({
      experience: ['', Validators.required],
      expectation: ['', Validators.required],
      understanding: ['', Validators.required],
      impact: ['', Validators.required],
      improvement: ['', Validators.required],
      location: ['', Validators.required],

      latitude: [null],
      longitude: [null],
      areaName: [''],

      Tourism: ['', Validators.required],
      'Culture & Traditions': ['', Validators.required],
      'Development & Governance': ['', Validators.required],
      'People-to-People Connect': ['', Validators.required],
      'Technology & Innovation': ['', Validators.required],

      challenge: ['', Validators.required],
      challengeDetail: ['']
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

    // FIX: defer the locationLoading = true assignment one microtask so it
    // doesn't mutate state in the middle of Angular's change-detection cycle,
    // which is what causes NG0100.
    this.feedbackForm.get('location')?.valueChanges.subscribe(value => {
      if (value === 'yes') {
        // Reset coords immediately (no UI flag change yet)
        this.feedbackForm.patchValue({
          latitude: null,
          longitude: null,
          areaName: ''
        });

        // Defer the flag flip to the next microtask — outside current CD cycle
        Promise.resolve().then(() => {
          this.locationLoading = true;
          this.cdr.detectChanges();
          this.getLocation();
        });

      } else {
        this.feedbackForm.patchValue({
          latitude: 0,
          longitude: 0,
          areaName: ''
        });

        // Same pattern for consistency: defer if currently in CD cycle
        Promise.resolve().then(() => {
          this.locationLoading = false;
          this.cdr.detectChanges();
        });
      }
    });

    window.addEventListener('beforeunload', this.handleUnload);
  }

  // ======================
  // GET LOCATION
  // ======================
  getLocation() {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      this.locationLoading = false;
      this.cdr.detectChanges();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        this.feedbackForm.patchValue({
          latitude: lat,
          longitude: lng
        });

        this.getAreaName(lat, lng);
      },
      (error) => {
        console.error('Location error:', error);
        alert('Location access denied or unavailable');
        this.locationLoading = false;
        this.cdr.detectChanges();
        this.feedbackForm.patchValue({
          latitude: 0,
          longitude: 0,
          areaName: ''
        });
      }
    );
  }

  getAreaName(lat: number, lng: number) {
    fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`)
      .then(res => res.json())
      .then(data => {
        const area = data?.address?.suburb || data?.address?.city || data?.address?.town || '';
        this.feedbackForm.patchValue({ areaName: area });
        this.locationLoading = false;
        this.cdr.detectChanges();
      })
      .catch(() => {
        this.locationLoading = false;
        this.cdr.detectChanges();
      });
  }

  get showChallengeDetail(): boolean {
    const val = this.feedbackForm.get('challenge')?.value;
    return val && val !== 'No';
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
      challenge: {
        type: data.challenge,
        detail: data.challengeDetail
      },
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
          }, 200);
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