import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ProfileComponent } from './profile/profile.component';
import { CounterComponent } from './counter/counter.component';

@Component({
  selector: 'app-root',
  imports: [LoginComponent, SignupComponent, ProfileComponent, CounterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  // property
  title = 'angular-demo-mani';
  name: string = 'MK';
  data: number | string = 30;

  // functions
  handleClick() {
    console.log('Function is Called');
    this.otherFunction();
  }

  otherFunction() {
    let x = 30; // variable
    console.log('Other Function is Called', x);
    this.name = 'mk';
    this.data = 'DT';
  }

  sum(a: number, b: number) {
    console.log('SUM::::', a + b);
  }
}
