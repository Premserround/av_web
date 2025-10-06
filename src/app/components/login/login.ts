import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterModule } from '@angular/router';
import { Constants } from '../../config/constants';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    RouterModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login implements OnInit {
  message = '';
  messageColor = 'red';

  // ✅ inject Router และ Constants เข้ามาใน constructor
  constructor(private router: Router, private constants: Constants) {}

  ngOnInit() {
    // ✅ ถ้าเคยล็อกอินไว้แล้ว ให้ข้ามไปหน้า home
    const user = localStorage.getItem('user');
    if (user) {
      this.router.navigate(['/home']);
    }
  }

  async onSubmit(event: Event) {
    event.preventDefault();

    const username = (document.getElementById('username') as HTMLInputElement).value;
    const password = (document.getElementById('password') as HTMLInputElement).value;

    try {
      const res = await fetch(`${this.constants.API_ENDPOINT}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (res.ok) {
        this.message = data.message || 'ล็อกอินสำเร็จ!';
        this.messageColor = 'green';
        console.log('User info:', data.user);

        // ✅ เก็บข้อมูลผู้ใช้ไว้ใน localStorage
        localStorage.setItem('user', JSON.stringify(data.user));

        // ✅ ใช้ router ของ Angular redirect
        this.router.navigate(['/home']);
      } else {
        this.message = data.message || 'เกิดข้อผิดพลาดในการล็อกอิน';
        this.messageColor = 'red';
      }
    } catch (error) {
      console.error('Fetch error:', error);
      this.message = 'เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ';
      this.messageColor = 'red';
    }
  }
}
