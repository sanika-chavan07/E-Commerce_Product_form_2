import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = 'E_Commerce_Product_Review';

  @ViewChild('ProductForm')
  ProductForm!: NgForm;

  onproductsubmit() {

    if (this.ProductForm.invalid) {
      return this.ProductForm.control.markAllAsTouched();
    }

    console.log(this.ProductForm.value);

    this.ProductForm.resetForm();
  }
}