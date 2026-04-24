// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class AppsScriptService {

//   // 🔗 Use ONLY the /exec URL
//   private scriptUrl = 'https://script.google.com/macros/s/AKfycbybzssk8rdftSCBOinMaomfRwPLP7znzpKKY0IkvWEk34UR76Nil6QNiMMIFMZ6V1sC/exec';

//   constructor() {}

//   // ✅ Send data to Google Sheets
//   submitFeedback(payload: any): Promise<void> {
//     const form = new FormData();

//     // 🔥 Must match Apps Script: e.parameter.data
//     form.append('data', JSON.stringify(payload));

//     return fetch(this.scriptUrl, {
//       method: 'POST',
//       mode: 'no-cors',        // required for GAS
//       body: form              // do NOT set Content-Type manually
//     })
//     .then(() => {
//       console.log('✅ Data sent to Google Sheet');
//     })
//     .catch((error: unknown) => {
//       // With no-cors, you won’t get real HTTP errors.
//       console.warn('⚠️ Network/extension issue (data may still be sent):', error);
//     });
//   }

// }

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