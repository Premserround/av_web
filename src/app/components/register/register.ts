import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { Constants } from '../../config/constants';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class Register {
  message = '';
  messageColor = 'red';
  previewUrl: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;

  constructor(private router: Router, private constants: Constants) { }
  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.selectedFile = file;
      const reader = new FileReader();
      reader.onload = () => this.previewUrl = reader.result;
      reader.readAsDataURL(file);
    }
  }

  async onSubmit(event: Event) {
    event.preventDefault();

    const username = (document.getElementById('username') as HTMLInputElement).value;
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const password = (document.getElementById('password') as HTMLInputElement).value;

    const formData = new FormData();
    formData.append("username", username);
    formData.append("email", email);
    formData.append("password", password);

    if (this.selectedFile) {
      formData.append("photo", this.selectedFile);
    }

    try {
      const res = await fetch(`${this.constants.API_ENDPOINT}/api/register`, {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (res.ok) {
        this.message = data.message || "สมัครสมาชิกสำเร็จ!";
        this.messageColor = "green";
        this.previewUrl = null;
        this.selectedFile = null;
        (document.getElementById('username') as HTMLInputElement).value = '';
        (document.getElementById('email') as HTMLInputElement).value = '';
        (document.getElementById('password') as HTMLInputElement).value = '';
      } else {
        this.message = data.message || "เกิดข้อผิดพลาดในการสมัคร";
        this.messageColor = "red";
      }
    } catch (error) {
      console.error("Fetch error:", error);
      this.message = "เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ";
      this.messageColor = "red";
    }
  }
}
