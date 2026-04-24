
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppsScriptService {

  private scriptUrl = 'https://script.google.com/macros/s/AKfycbz_UuXN7FfJ3v2FjkAy0b7-a5LjiKWXp_g0DyWG-21EEP874Ttxt7GXS2iTvzujoTlz/exec';

  constructor() {}

  // ✅ ONLY SUBMIT (no response handling)
  submitFeedback(payload: any): Promise<void> {
    const form = new FormData();
    form.append('data', JSON.stringify(payload));

    return fetch(this.scriptUrl, {
      method: 'POST',
      mode: 'no-cors',   // 🔥 MUST for GAS
      body: form
    })
    .then(() => {
      console.log('✅ Submitted');
    })
    .catch((err) => {
      console.warn('⚠️ Network issue:', err);
    });
  }
}