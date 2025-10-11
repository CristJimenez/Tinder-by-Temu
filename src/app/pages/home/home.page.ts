import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import chatPlugin from 'src/app/plugins/chatPlugin/chatPlugin';
import matchingPlugin from 'src/app/plugins/matchingPlugin/matchingPlugin';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {

  constructor(
    private readonly router: Router,
  ) { }

  ngOnInit() {
  }

  public async matchingExecute() {
    try {
      const response = await matchingPlugin.execute();
      console.log('MY MATCHING PLUGIN RESPONSE: ', JSON.stringify(response));
    } catch (error) {
      console.error('MY MATCHING PLUGIN ERROR: ', JSON.stringify(error));
    }
  }
  
  public async chatExecute() {
    try {
      const response = await chatPlugin.execute();
      console.log('MY CHAT PLUGIN RESPONSE: ', JSON.stringify(response));
    } catch (error) {
      console.error('MY CHAT PLUGIN ERROR: ', JSON.stringify(error));
    }
  }

  public goProfile() {
    this.router.navigate(['/profile']);
  }

}
