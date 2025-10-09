import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Loading } from 'src/app/core/providers/loading/loading';
import { User } from 'src/app/shared/services/user/user';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {

  public email!: FormControl;
  public password!: FormControl;
  public loginForm!: FormGroup;

  constructor(
    private loadingSrv: Loading,
    private userSrv: User,
    private readonly router: Router,
  ) {}

  ngOnInit() {
    this.initForm();
  }

  public async logIn() {
    await this.loadingSrv.present({
      msg: 'Wait a moment...',
    });
    const uid = await this.userSrv.logIn(this.email.value, this.password.value);
    await this.loadingSrv.dimiss();
    localStorage.setItem("uid", uid);
    this.router.navigate(['/home']);
    this.loginForm.reset();
  }

  public initForm() {
    this.email = new FormControl('', [Validators.required, Validators.email]);
    this.password = new FormControl('', [Validators.required, Validators.minLength(4)]);
    this.loginForm = new FormGroup({
      email: this.email,
      password: this.password,
    });
  }

}
