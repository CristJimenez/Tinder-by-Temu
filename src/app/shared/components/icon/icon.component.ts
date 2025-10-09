import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.scss'],
  standalone: false,
})
export class IconComponent  implements OnInit {

  @Input() name: string = '';
  @Input() color: string = '';

  constructor() { }

  ngOnInit() {}

}
