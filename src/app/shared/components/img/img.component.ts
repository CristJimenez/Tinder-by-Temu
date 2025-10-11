import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-img',
  templateUrl: './img.component.html',
  styleUrls: ['./img.component.scss'],
  standalone: false,
})
export class ImgComponent  implements OnInit {

  @Input() src: string = '';

  constructor() { }

  ngOnInit() {}

}
