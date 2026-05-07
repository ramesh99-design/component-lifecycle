import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { IUser } from '../../_models/user.model';
import { AuthService } from '../../_services/authservice';

@Component({
  selector: 'app-user-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-auth.html',
  styleUrls: ['./user-auth.css'],
})
export class UserAuth {

  isRegisterMode: boolean = false;

  @ViewChild('f') authForm!: NgForm;

  constructor(private authService: AuthService) {}

  registerToggle() {
    this.isRegisterMode = !this.isRegisterMode;
  }

  onSubmit() {

    if (!this.authForm.valid) return;  // ✅ validation check

    const user: IUser = {
      emailAddress: this.authForm.value.emailAddress,
      password: this.authForm.value.userPassword
    };

    if (this.isRegisterMode) {
      this.authService.register(user);   // ✅ register
    } else {
      this.authService.login(user);      // ✅ login (FIXED)
    }

    this.authForm.reset(); // ✅ reset form
  }
}
