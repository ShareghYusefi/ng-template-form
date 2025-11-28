import { Component } from '@angular/core';

@Component({
  selector: 'app-template-form',
  standalone: false,
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {
  onSubmit(form: any) {
    console.log('Form submitted', form.value);
  }
}
