import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import { Constants } from '../../config/constants';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule,RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {
  message = '';
  messageColor = 'red';
  
  constructor( private constants: Constants) { }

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

      // เก็บข้อมูลผู้ใช้ไว้ (ถ้าต้องการใช้ในหน้า home)
      localStorage.setItem('user', JSON.stringify(data.user));

      // redirect ไปหน้า home
      window.location.href = '/home';  // ถ้าคุณมีไฟล์ home.html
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
