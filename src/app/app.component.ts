import {
  Component,
  computed,
  effect,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { ProfileComponent } from './profile/profile.component';
import { CounterComponent } from './counter/counter.component';
import { UserComponent } from './user/user.component';

@Component({
  selector: 'app-root',
  imports: [
    LoginComponent,
    SignupComponent,
    ProfileComponent,
    CounterComponent,
    UserComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  // property
  title = 'angular-demo-mani';
  name: string = 'MK';
  data: number | string = 30;
  display = true;
  val = 10;
  dispalyDiv = false;
  color = 'red';
  users = ['mk', 'tony', 'AJ', 'sam'];
  students = [
    { name: 'anil', age: 22, mail: 'anil@gmail.com' },
    { name: 'peter', age: 29, mail: 'peter@gmail.com' },
    { name: 'sam', age: 45, mail: 'sam@gmail.com' },
  ];

  age = 50;
  count = signal(10);

  // data1 = signal<number | string>(10);
  data1: WritableSignal<number | string> = signal(10);
  data2: Signal<number> = computed(() => 30);

  constructor() {
    effect(() => {
      console.log('EFFECT:::', this.count());
    });
  }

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

  hide() {
    this.display = false;
  }

  show() {
    this.display = true;
  }

  toggle() {
    this.display = !this.display;
  }

  handleColor(val: string) {
    this.color = val;
  }

  getStuName(stuName: string) {
    console.log('STUNAME:::', stuName);
  }

  handleEvent(event: Event) {
    console.log(
      'Function Called....',
      event.type,
      event.target,
      (event.target as HTMLInputElement).name,
      (event.target as HTMLInputElement).className,
    );
  }

  updateValue(type: string) {
    // this.age = 200;
    if (type === 'inc') {
      this.count.set(this.count() + 1);
    } else {
      this.count.set(this.count() - 1);
    }
  }

  updateSignal() {
    this.data1.set('Hii');
  }
}
