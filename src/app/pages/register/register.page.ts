import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from 'src/app/shared/services/user/user';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false,
})
export class RegisterPage implements OnInit {

  public name!: FormControl;
  public lastName!: FormControl;
  public email!: FormControl;
  public password!: FormControl;
  public country!: FormControl;
  public city!: FormControl;
  public gender!: FormControl;
  public showGenderProfile!: FormControl;
  public birthDate!: FormControl;
  public passions!: FormControl;
  public photos!: FormControl;
  public registerForm!: FormGroup;

  constructor(
    private readonly userSrv: User,
    private readonly router: Router,
  ) { }

  ngOnInit() {
    this.initForm();
  }

  public backLogin() {
    this.router.navigate(['/login']);
  }

  public async doRegister() {
    await this.userSrv.create(this.registerForm.value);
    this.registerForm.reset();
    this.router.navigate(['/login']);
  }

  public initForm() {
    this.name = new FormControl('', [Validators.required]);
    this.lastName = new FormControl('', [Validators.required]);
    this.email = new FormControl('', [Validators.required, Validators.email]);
    this.password = new FormControl('', [Validators.required, Validators.minLength(4)]);
    this.country = new FormControl('', [Validators.required]);
    this.city = new FormControl('', [Validators.required]);
    this.gender = new FormControl('', [Validators.required]);
    this.showGenderProfile = new FormControl('', [Validators.required]);
    this.birthDate = new FormControl('', [Validators.required]);
    this.passions = new FormControl('', [Validators.required]);
    this.photos = new FormControl('', [Validators.required]);
    this.registerForm = new FormGroup({
      name: this.name,
      lastName: this.lastName,
      email: this.email,
      password: this.password,
      country: this.country,
      city: this.city,
      gender: this.gender,
      showGenderProfile: this.showGenderProfile,
      birthDate: this.birthDate,
      passions: this.passions,
      photos: this.photos,
    });
  }

}
