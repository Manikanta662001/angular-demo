import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css',
})
export class CounterComponent {
  count: number = 0;
  username = '';

  handleIncrement() {
    this.count += 1;
  }

  handleDecrement() {
    this.count -= 1;
  }

  handleReset() {
    this.count = 0;
  }

  handleCounter(val: string) {
    if (val === 'plus') {
      this.count += 1;
    } else if (val === 'minus') {
      this.count = this.count === 0 ? this.count : this.count - 1;
    } else {
      this.count = 0;
    }
  }

  getUserName(event: Event) {
    const name = (event.target as HTMLInputElement).value;
    console.log('EVE:::', name);
    this.username = name;
  }

  setUserName() {
    this.username = "AK";
  }

  getUserNameWithTemplate(val: string) {
    console.log('VAL:::', val)
  }
}
