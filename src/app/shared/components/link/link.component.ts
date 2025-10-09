import { Component, Input, OnInit } from '@angular/core';
import { AppRoutingModule } from "src/app/app-routing.module";

@Component({
  selector: 'app-link',
  templateUrl: './link.component.html',
  styleUrls: ['./link.component.scss'],
  standalone: false,
})
export class LinkComponent  implements OnInit {

  @Input() link: string = '';
  @Input() value: string = '';

  constructor() { }

  ngOnInit() {}

}
