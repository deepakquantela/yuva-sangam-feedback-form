import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './feedback-form.html',
  styleUrls: ['./feedback-form.css'],
})
export class FeedbackForm implements OnInit {

  feedbackForm: FormGroup;

  aspects = [
    'Tourism',
    'Culture & Traditions',
    'Development & Governance',
    'People-to-People Connect',
    'Technology & Innovation'
  ];

  constructor(private fb: FormBuilder) {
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

  // ✅ Getter for UI
  get areaName() {
    return this.feedbackForm.get('areaName')?.value;
  }

  ngOnInit() {
  this.feedbackForm.get('location')?.valueChanges.subscribe(value => {

    const latControl = this.feedbackForm.get('latitude');
    const lngControl = this.feedbackForm.get('longitude');

    if (value === 'yes') {
      // 🔥 Fetch location
      this.getLocation();

      // ✅ Add validators
      latControl?.setValidators([Validators.required]);
      lngControl?.setValidators([Validators.required]);
    } 
    else if (value === 'no') {
      // 🔥 Reset values immediately
      this.feedbackForm.patchValue({
        latitude: 0,
        longitude: 0,
        areaName: 'NA'
      });

      console.log('Location set to NO → default values applied');

      // ✅ Remove validators
      latControl?.clearValidators();
      lngControl?.clearValidators();
    }

    // ✅ Always update validation state
    latControl?.updateValueAndValidity();
    lngControl?.updateValueAndValidity();
  });
}
  // ✅ Get GPS
  getLocation() {
    if (!navigator.geolocation) {
      console.warn('Geolocation not supported');
      return;
    }

   navigator.geolocation.getCurrentPosition((position) => {

  if (this.feedbackForm.get('location')?.value !== 'yes') {
    return; // 🔥 user switched to NO → ignore result
  }

  const lat = position.coords.latitude;
  const lng = position.coords.longitude;

  this.feedbackForm.patchValue({
    latitude: lat,
    longitude: lng
  });

  this.getAreaName(lat, lng);
});
  }

  // ✅ Reverse geocode (neighbourhood priority)
  getAreaName(lat: number, lng: number) {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`;

    fetch(url)
      .then(res => res.json())
      .then(data => {
        const addr = data.address || {};

        const area =
          addr.neighbourhood ||
          addr.suburb ||
          addr.road ||
          addr.village ||
          addr.town ||
          addr.city ||
          'Unknown';

        console.log('Neighbourhood:', area);

        this.feedbackForm.patchValue({
          areaName: area
        });
      })
      .catch(err => {
        console.error('Area fetch error:', err);
      });
  }

  // ✅ Submit
  onSubmit() {
    if (this.feedbackForm.invalid) {
      this.feedbackForm.markAllAsTouched();
      return;
    }

    const data = this.feedbackForm.value;

    const finalJson = {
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
      }, {})
    };

    console.log('===== FINAL JSON =====');
    console.log(JSON.stringify(finalJson, null, 2));
  }
}