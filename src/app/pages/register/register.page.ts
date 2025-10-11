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

  public dateMax = new Date().toISOString;
  
  public options = [
    { name: 'Harry potter', seleccionado: false },
    { name: 'Music', seleccionado: false },
    { name: 'Video games', seleccionado: false },
    { name: 'Camping', seleccionado: false },
    { name: 'Beer', seleccionado: false },
    { name: 'Yoga', seleccionado: false },
    { name: 'Running', seleccionado: false },
    { name: 'Travel', seleccionado: false },
    { name: 'Instagram', seleccionado: false },
    { name: 'Gym', seleccionado: false },
    { name: 'J-Pop', seleccionado: false },
    { name: 'K-Pop', seleccionado: false },
    { name: 'Skate boarding', seleccionado: false },
    { name: 'Reading', seleccionado: false },
    { name: 'Lo-F1', seleccionado: false },
    { name: 'Hicking', seleccionado: false },
    { name: 'Meditation', seleccionado: false },
    { name: 'Sushi', seleccionado: false },
    { name: 'Basketball', seleccionado: false },
    { name: 'Football', seleccionado: false },
    { name: 'Books', seleccionado: false },
  ];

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

  public toggleOptions(option: any) {
    option.seleccionado = !option.seleccionado;

    const selected = this.passions.value || [];

  if (option.seleccionado) {
    this.passions.setValue([...selected, option.name]);
  } else {
    this.passions.setValue(selected.filter((p: string) => p !== option.name));
  }

  this.passions.markAsTouched();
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
    this.passions = new FormControl([], [Validators.required]);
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
