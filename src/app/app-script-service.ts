
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppsScriptService {

  private scriptUrl = 'https://script.google.com/macros/s/AKfycbxKWsjydF6Hwt_6-S717rLLap5cf5Gdy4JNfUdVB2KQWkc1rieP5rk7g1dYqZObGAVx/exec';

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