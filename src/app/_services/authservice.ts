import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { ICurrentUser, IUser } from '../_models/user.model';
import { BehaviorSubject } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

const BASE_URL = 'https://identitytoolkit.googleapis.com/v1/accounts';
const API_KEY = 'AIzaSyA5tHJciNCBLADn9yiLhA5K-2CNC0Jj9Zg';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSource = new BehaviorSubject<ICurrentUser | null>(null);
  currentUser$ = this.currentUserSource.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
  ) {
    this.autoLogin();
  }

  register(user: IUser) {
    return this.http
      .post<ICurrentUser>(`${BASE_URL}:signUp?key=${API_KEY}`, {
        email: user.emailAddress,
        password: user.password,
        returnSecureToken: true,
      })
      .subscribe({
        next: (res) => {
          this.handleAuth(res);
          this.toastr.success('Registered successfully!', 'Welcome');
        },
        error: () => {
          // ✅ Error handled by errorInterceptor globally
        },
      });
  }

  login(user: IUser) {
    return this.http
      .post<ICurrentUser>(`${BASE_URL}:signInWithPassword?key=${API_KEY}`, {
        email: user.emailAddress,
        password: user.password,
        returnSecureToken: true,
      })
      .subscribe({
        next: (res) => {
          this.handleAuth(res);
          this.toastr.success('Logged in successfully!', 'Welcome');
        },
        error: () => {
          // ✅ Error handled by errorInterceptor globally
        },
      });
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUserSource.next(null);
    this.router.navigate(['/user-auth']);
  }

  private handleAuth(res: ICurrentUser) {
    const user: ICurrentUser = {
      idToken: res.idToken,
      email: res.email,
      refreshToken: res.refreshToken,
      expiresIn: res.expiresIn,
      localId: res.localId,
    };
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUserSource.next(user);
    this.router.navigate(['/']);
  }

  private autoLogin() {
    const data = localStorage.getItem('user');
    if (!data) return;
    const user: ICurrentUser = JSON.parse(data);
    if (!user?.idToken) return;
    this.currentUserSource.next(user);
  }
}
