import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Constants } from '../../config/constants';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './edit-profile.html',
  styleUrls: ['./edit-profile.scss']
})
export class EditProfile implements OnInit {
  username = '';
  email = '';
  password = '';
  photo: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;

  message = '';
  messageColor = 'red';

  constructor(private constants: Constants) {}

  ngOnInit() {
    // ดึงข้อมูลผู้ใช้จาก localStorage
    const user = localStorage.getItem('user');
    if (user) {
      const u = JSON.parse(user);
      this.username = u.username;
      this.email = u.email;
      this.previewUrl = u.photo ? `${this.constants.API_ENDPOINT}${u.photo}` : null;
    }
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.photo = input.files[0];
      const reader = new FileReader();
      reader.onload = () => (this.previewUrl = reader.result);
      reader.readAsDataURL(this.photo);
    }
  }

  async onSubmit(event: Event) {
    event.preventDefault();

    const user = localStorage.getItem('user');
    if (!user) {
      this.message = 'ไม่พบข้อมูลผู้ใช้ กรุณาเข้าสู่ระบบใหม่';
      this.messageColor = 'red';
      return;
    }

    const u = JSON.parse(user);

    const formData = new FormData();
    formData.append('username', this.username);
    formData.append('email', this.email);
    if (this.password) formData.append('password', this.password);
    if (this.photo) formData.append('photo', this.photo);

    try {
      const res = await fetch(`${this.constants.API_ENDPOINT}/api/user/${u.uid}`, {
        method: 'PUT',
        body: formData
      });

      const data = await res.json();

      if (res.ok) {
        this.message = data.message || 'อัปเดตโปรไฟล์สำเร็จ!';
        this.messageColor = 'green';

        // อัปเดต localStorage
        const updatedUser = {
          ...u,
          username: this.username,
          email: this.email,
          photo: data.photoUrl || u.photo
        };
        localStorage.setItem('user', JSON.stringify(updatedUser));
      } else {
        this.message = data.message || 'เกิดข้อผิดพลาด';
        this.messageColor = 'red';
      }
    } catch (err) {
      console.error('Error:', err);
      this.message = 'เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ';
      this.messageColor = 'red';
    }
  }
}
