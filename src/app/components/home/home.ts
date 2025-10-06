import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';
import { Constants } from '../../config/constants';
import { Header } from '../header/header';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, Header],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {
  user: any = null;
  profileImage: string = 'assets/default-avatar.png';

  constructor(private router: Router, private constants: Constants) {}

  ngOnInit(): void {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);

      // ถ้ามีรูปให้ใช้ URL ของ server, ถ้าไม่มีใช้ default
      this.profileImage = this.user.photo
        ? `${this.constants.API_ENDPOINT}${this.user.photo}`  // ถ้า server ส่ง /uploads/abc.jpg แล้วไม่ต้องเพิ่ม /uploads/
        : 'assets/default-avatar.png';


      console.log('Loaded user:', this.user);
    } else {
      this.router.navigate(['/login']);
    }
  }
  // ✅ ฟังก์ชันออกจากระบบ
  logout() {
    localStorage.removeItem('user'); // ลบข้อมูลผู้ใช้
    this.router.navigate(['/']); // กลับไปหน้า login
  }
}
