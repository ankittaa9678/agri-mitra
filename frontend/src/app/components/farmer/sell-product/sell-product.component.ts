import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sell-product',
  templateUrl: './sell-product.component.html',
  styleUrls: ['./sell-product.component.css']
})
export class SellProductComponent implements OnInit {
  productForm!: FormGroup;
  isLoading = false;
  successMessage = '';
  errorMessage = '';
  minimumAllowedPrice = 0;

  availableCrops = ['Wheat', 'Rice', 'Cotton', 'Sugarcane', 'Soybean', 'Maize', 'Turmeric'];
  
  // Mock market dictionary
  marketPrices: { [key: string]: number } = {
      'Wheat': 2200,
      'Rice': 3100,
      'Cotton': 7500,
      'Sugarcane': 350,
      'Soybean': 4600,
      'Maize': 2000,
      'Turmeric': 14000
  };

  constructor(private fb: FormBuilder, private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      qualityGrade: ['A', Validators.required],
      quantity: ['', [Validators.required, Validators.min(1), Validators.max(999999)]],
      minimumPrice: ['', [Validators.required, Validators.min(1)]],
      location: ['', Validators.required]
    });

    this.productForm.get('name')?.valueChanges.subscribe(() => this.updateMinimumAllowedPrice());
    this.productForm.get('quantity')?.valueChanges.subscribe(() => this.updateMinimumAllowedPrice());
  }

  updateMinimumAllowedPrice(): void {
    const crop = this.productForm.get('name')?.value;
    const qty = this.productForm.get('quantity')?.value;
    
    if (crop && qty > 0) {
      this.minimumAllowedPrice = this.marketPrices[crop] * qty;
      this.productForm.get('minimumPrice')?.setValidators([Validators.required, Validators.min(this.minimumAllowedPrice)]);
      this.productForm.get('minimumPrice')?.updateValueAndValidity({ emitEvent: false });
      this.productForm.patchValue({ minimumPrice: this.minimumAllowedPrice });
    } else {
      this.minimumAllowedPrice = 0;
      this.productForm.get('minimumPrice')?.setValidators([Validators.required, Validators.min(1)]);
      this.productForm.get('minimumPrice')?.updateValueAndValidity({ emitEvent: false });
      this.productForm.patchValue({ minimumPrice: '' }, { emitEvent: false });
    }
  }

  getMarketPrice(): string {
     const crop = this.productForm.get('name')?.value;
     if(!crop) return 'Select Crop';
     return this.marketPrices[crop].toString();
  }

  onSubmit(): void {
    if (this.productForm.invalid) return;
    this.isLoading = true;
    this.errorMessage = '';

    this.api.addFarmerProduct(this.productForm.value).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMessage = 'Product listing request submitted successfully! Awaiting Admin approval.';
        setTimeout(() => this.router.navigate(['/farmer']), 2000);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Failed to submit product request. Please try again.';
      }
    });
  }
}
