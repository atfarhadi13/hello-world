import { Component, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  form: FormGroup;
  isSubmitting = signal(false);
  serverError = signal<string | null>(null);

  constructor(private fb: FormBuilder) {
    const rememberedEmail = localStorage.getItem('remembered_email') || '';
    const remember = !!rememberedEmail;

    this.form = this.fb.group({
      email: [rememberedEmail, [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      remember: [remember],
    });

    effect(() => {
      const rememberVal = this.form.get('remember')?.value;
      const emailVal = this.form.get('email')?.value;
      if (rememberVal && emailVal) {
        localStorage.setItem('remembered_email', emailVal);
      } else {
        localStorage.removeItem('remembered_email');
      }
    });
  }

  get f() { return this.form.controls; }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isSubmitting.set(true);
    this.serverError.set(null);

    try {
      console.log('Login payload:', this.form.value);

    } catch (e: any) {
      this.serverError.set(e?.message || 'Login failed. Please try again.');
    } finally {
      this.isSubmitting.set(false);
    }
  }

  onForgotPassword() {

    console.log('Forgot password clicked');
  }
}
