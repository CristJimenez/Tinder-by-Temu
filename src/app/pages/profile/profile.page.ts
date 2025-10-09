import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Loading } from 'src/app/core/providers/loading/loading';
import { User } from 'src/app/shared/services/user/user';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false,
})
export class ProfilePage implements OnInit {

  constructor(
    private loadingSrv: Loading,
    private userSrv: User,
    private readonly router: Router
  ) { }

  ngOnInit() {
  }

  public goHome() {
    this.router.navigate(['/home']);
  }

  public async logOut() {
    await this.loadingSrv.present({
      msg: "Log Out...",
    });
    await this.userSrv.logOut()
    await this.loadingSrv.dimiss();
    this.router.navigate(['/']);
    localStorage.removeItem("uid");
  }


}
