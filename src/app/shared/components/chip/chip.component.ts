import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-chip',
  templateUrl: './chip.component.html',
  styleUrls: ['./chip.component.scss'],
  standalone: false,
})
export class ChipComponent  implements OnInit {

  @Input() value: string = '';
  
  active: boolean = false;

  toggle() {
    this.active = !this.active;
  }

  constructor() { }

  ngOnInit() {}

}
