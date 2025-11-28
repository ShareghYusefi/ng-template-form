import { Component } from '@angular/core';

@Component({
  selector: 'app-template-form',
  standalone: false,
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {
  person = {
    email: '',
    password: '',
    subscribe: false,
  };

  onSubmit() {
    console.log('Form submitted', this.person);
  }
}
