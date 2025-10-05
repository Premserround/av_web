import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { Header } from '../header/header';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule,Header],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {
  user: any = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const storedUser = localStorage.getItem('user'); // ดึงจาก localStorage
    if (storedUser) {
      this.user = JSON.parse(storedUser); // แปลงเป็น object
      console.log('Loaded user:', this.user); // ตรวจสอบ console
    } else {
      // ถ้าไม่ได้ login → redirect ไปหน้า login
      this.router.navigate(['/login']);
    }
  }
}
