import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from './_services/authservice';
import { Main } from "./core/main/main";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Main],
  templateUrl: './app.html',
})
export class App {
  constructor(private authservice: AuthService) {}
}
