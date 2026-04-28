

// import { Injectable, NgZone } from '@angular/core';
// import { BehaviorSubject } from 'rxjs';

// declare var google: any;

// @Injectable({
//   providedIn: 'root'
// })
// export class GoogleAuthService {
//   private user$ = new BehaviorSubject<any>(null);
//   private isAuthenticated$ = new BehaviorSubject<boolean>(false);

//   constructor(private ngZone: NgZone) {
//     this.waitForGoogle();
//     this.checkStoredUser();
//   }

//   // ✅ Wait for Google SDK to load
//   private waitForGoogle() {
//     if (typeof google !== 'undefined') {
//       this.initGoogle();
//     } else {
//       // Retry after 500ms if Google SDK not loaded yet
//       setTimeout(() => this.waitForGoogle(), 500);
//     }
//   }

//   private initGoogle() {
//     if (typeof google === 'undefined' || !google.accounts) {
//       console.error('Google SDK not available');
//       return;
//     }

//     try {
//       google.accounts.id.initialize({
//         client_id: '232680490061-dgc3i1qpdvv1g39eplo2pn0tpqoq3lai.apps.googleusercontent.com',
//         callback: (response: any) => this.handleLogin(response)
//       });
//     } catch (error) {
//       console.error('Google initialization error:', error);
//     }
//   }

//   private checkStoredUser() {
//     const stored = localStorage.getItem('googleUser');
//     if (stored) {
//       try {
//         const user = JSON.parse(stored);
//         this.user$.next(user);
//         this.isAuthenticated$.next(true);
//       } catch (error) {
//         console.error('Error parsing stored user:', error);
//       }
//     }
//   }

//   private handleLogin(response: any) {
//     this.ngZone.run(() => {
//       try {
//         const token = response.credential;
//         const decodedToken = this.parseJwt(token);
        
//         const user = {
//           name: decodedToken.name,
//           email: decodedToken.email,
//           picture: decodedToken.picture,
//           token: token
//         };

//         this.user$.next(user);
//         this.isAuthenticated$.next(true);
//         localStorage.setItem('googleUser', JSON.stringify(user));
//       } catch (error) {
//         console.error('Login error:', error);
//       }
//     });
//   }

//   private parseJwt(token: string) {
//     try {
//       const base64Url = token.split('.')[1];
//       const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
//       const jsonPayload = decodeURIComponent(
//         atob(base64)
//           .split('')
//           .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
//           .join('')
//       );
//       return JSON.parse(jsonPayload);
//     } catch (error) {
//       console.error('JWT parse error:', error);
//       return {};
//     }
//   }

//   getUser() {
//     return this.user$.asObservable();
//   }

//   isAuthenticated() {
//     return this.isAuthenticated$.asObservable();
//   }

//   renderButton(elementId: string) {
//     if (typeof google !== 'undefined' && google.accounts) {
//       const element = document.getElementById(elementId);
//       if (element) {
//         google.accounts.id.renderButton(element, {
//           theme: 'outline',
//           size: 'large'
//         });
//       }
//     }
//   }

//   logout() {
//     if (typeof google !== 'undefined' && google.accounts) {
//       google.accounts.id.disableAutoSelect();
//     }
//     this.user$.next(null);
//     this.isAuthenticated$.next(false);
//     localStorage.removeItem('googleUser');
//   }
// }

import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

declare var google: any;

@Injectable({
  providedIn: 'root'
})
export class GoogleAuthService {
  private user$ = new BehaviorSubject<any>(null);
  private isAuthenticated$ = new BehaviorSubject<boolean>(false);

  constructor(private ngZone: NgZone) {
    this.waitForGoogle();
    this.checkStoredUser();
  }

  // ✅ Wait for Google SDK to load
  private waitForGoogle() {
    if (typeof google !== 'undefined') {
      this.initGoogle();
    } else {
      // Retry after 500ms if Google SDK not loaded yet
      setTimeout(() => this.waitForGoogle(), 500);
    }
  }

  private initGoogle() {
    if (typeof google === 'undefined' || !google.accounts) {
      console.error('Google SDK not available');
      return;
    }

    try {
      google.accounts.id.initialize({
        client_id: '232680490061-dgc3i1qpdvv1g39eplo2pn0tpqoq3lai.apps.googleusercontent.com',
        callback: (response: any) => this.handleLogin(response)
      });
    } catch (error) {
      console.error('Google initialization error:', error);
    }
  }

  private checkStoredUser() {
    const stored = localStorage.getItem('googleUser');
    if (stored) {
      try {
        const user = JSON.parse(stored);
        this.user$.next(user);
        this.isAuthenticated$.next(true);
      } catch (error) {
        console.error('Error parsing stored user:', error);
      }
    }
  }

  private handleLogin(response: any) {
    this.ngZone.run(() => {
      try {
        const token = response.credential;
        const decodedToken = this.parseJwt(token);
        
        const user = {
          name: decodedToken.name,
          email: decodedToken.email,
          picture: decodedToken.picture,
          token: token
        };

        this.user$.next(user);
        this.isAuthenticated$.next(true);
        localStorage.setItem('googleUser', JSON.stringify(user));
      } catch (error) {
        console.error('Login error:', error);
      }
    });
  }

  private parseJwt(token: string) {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('JWT parse error:', error);
      return {};
    }
  }

  getUser() {
    return this.user$.asObservable();
  }

  isAuthenticated() {
    return this.isAuthenticated$.asObservable();
  }

  // ✅ Public method: wait for Google SDK to be ready
  public async waitForGoogleReady(): Promise<void> {
    return new Promise((resolve) => {
      const checkGoogle = () => {
        if (typeof google !== 'undefined' && google.accounts) {
          resolve();
        } else {
          setTimeout(checkGoogle, 300);
        }
      };
      checkGoogle();
    });
  }

  renderButton(elementId: string) {
    if (typeof google !== 'undefined' && google.accounts) {
      const element = document.getElementById(elementId);
      if (element) {
        google.accounts.id.renderButton(element, {
          theme: 'outline',
          size: 'large',
           width: 280 
        });
      }
    }
  }

  logout() {
    if (typeof google !== 'undefined' && google.accounts) {
      google.accounts.id.disableAutoSelect();
    }
    this.user$.next(null);
    this.isAuthenticated$.next(false);
    localStorage.removeItem('googleUser');
  }
}