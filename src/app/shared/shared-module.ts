import { NgModule } from '@angular/core';
import { InputComponent } from './components/input/input.component';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ButtonComponent } from './components/button/button.component';
import { LinkComponent } from './components/link/link.component';
import { User } from './services/user/user';
import { IconComponent } from './components/icon/icon.component';
import { ChipComponent } from './components/chip/chip.component';
import { ImgComponent } from './components/img/img.component';

const modules = [ IonicModule, ReactiveFormsModule, FormsModule, RouterModule ];
const components = [ InputComponent, ButtonComponent, LinkComponent, IconComponent, ChipComponent, ImgComponent ];
const providers = [ User ];

@NgModule({
  declarations: [ ...components ],
  providers: [ ...providers ],
  imports: [ ...modules ],
  exports: [ ...modules, ...components ],
})
export class SharedModule { } 
