import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-vendor-payments',
  templateUrl: './vendor-payments.component.html',
  styleUrls: ['./vendor-payments.component.css']
})
export class VendorPaymentsComponent implements OnInit {

  paymentOrders: any[] = [];
  message = '';
  messageType = '';

  showPaymentModal = false;
  showOtpStep = false;
  selectedOrder: any = null;
  paymentMethod: 'CARD' | 'UPI' = 'CARD';
  paymentForm!: FormGroup;
  otpInput = '';
  otpError = '';
  upiPinError = '';

  constructor(private api: ApiService, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.fetchOrders();
    this.initForm();
  }

  initForm(): void {
    this.paymentForm = this.fb.group({
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{12}$')]],
      expiry: ['', [Validators.required, Validators.pattern('^(0[1-9]|1[0-2])([0-9]{2})$')]],
      cvv: ['', [Validators.required, Validators.pattern('^[0-9]{3}$')]],
      upiId: [''],
      upiPin: ['']
    });
  }

  fetchOrders(): void {
    this.api.getMyOrders().subscribe({
        next: (orders) => {
            this.paymentOrders = orders.filter((o: any) => o.winningBid.status === 'WON');
        },
        error: (err) => {
            console.error('Failed to fetch vendor payment orders', err);
        }
    });
  }

  setPaymentMethod(method: 'CARD' | 'UPI') {
    this.paymentMethod = method;
    
    const upiId = this.paymentForm.get('upiId');
    const upiPin = this.paymentForm.get('upiPin');
    const card = this.paymentForm.get('cardNumber');
    const expiry = this.paymentForm.get('expiry');
    const cvv = this.paymentForm.get('cvv');

    if (method === 'UPI') {
      upiId?.setValidators([Validators.required, Validators.pattern('^[\\w.-]+@[\\w.-]+$'), Validators.maxLength(16)]);
      upiPin?.setValidators([Validators.required, Validators.pattern('^[0-9]{6}$')]);
      card?.clearValidators();
      expiry?.clearValidators();
      cvv?.clearValidators();
    } else {
      upiId?.clearValidators();
      upiPin?.clearValidators();
      card?.setValidators([Validators.required, Validators.pattern('^[0-9]{12}$')]);
      expiry?.setValidators([Validators.required, Validators.pattern('^(0[1-9]|1[0-2])([0-9]{2})$')]);
      cvv?.setValidators([Validators.required, Validators.pattern('^[0-9]{3}$')]);
    }
    
    upiId?.updateValueAndValidity();
    upiPin?.updateValueAndValidity();
    card?.updateValueAndValidity();
    expiry?.updateValueAndValidity();
    cvv?.updateValueAndValidity();
  }

  preventLetters(event: KeyboardEvent): boolean {
    if (event.ctrlKey || event.metaKey || event.altKey) return true;
    if (['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Enter'].includes(event.key)) {
      return true;
    }
    if (event.key >= '0' && event.key <= '9') {
      return true;
    }
    event.preventDefault();
    return false;
  }

  preventLettersExpiry(event: KeyboardEvent): boolean {
    if (event.ctrlKey || event.metaKey || event.altKey) return true;
    if (['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Enter'].includes(event.key)) {
      return true;
    }
    if ((event.key >= '0' && event.key <= '9') || event.key === '/') {
      return true;
    }
    event.preventDefault();
    return false;
  }

  openPaymentModal(order: any): void {
    this.selectedOrder = order;
    this.showPaymentModal = true;
    this.showOtpStep = false;
    this.otpInput = '';
    this.otpError = '';
    this.upiPinError = '';
    this.setPaymentMethod('CARD');
    this.paymentForm.reset();
  }

  closePaymentModal(): void {
    this.showPaymentModal = false;
    this.selectedOrder = null;
    this.otpInput = '';
    this.otpError = '';
    this.upiPinError = '';
  }

  processPaymentDetails(): void {
    if (this.paymentForm.invalid) {
      this.paymentForm.markAllAsTouched();
      return;
    }
    
    this.upiPinError = '';
    
    if (this.paymentMethod === 'UPI') {
        if (this.paymentForm.get('upiPin')?.value !== '123456') {
            this.upiPinError = 'Authentication Failed: Incorrect UPI PIN.';
            return;
        }
        this.processFinalPayment();
    } else {
        this.showOtpStep = true;
        this.otpError = '';
    }
  }

  verifyOtp(): void {
    if (this.otpInput === '12345') {
       this.processFinalPayment();
    } else {
       this.otpError = 'Payment Failed: Invalid OTP code.';
    }
  }
  
  processFinalPayment(): void {
       this.api.payForOrder(this.selectedOrder.id).subscribe({
           next: () => {
               const idx = this.paymentOrders.findIndex(o => o.id === this.selectedOrder.id);
               if(idx > -1) {
                   this.paymentOrders[idx].paymentStatus = 'VERIFYING';
                   this.showMessage('Payment successfully verified! Waiting for admin confirmation.', 'success');
               }
               this.closePaymentModal();
           },
           error: (err) => {
               this.showMessage('Failed to complete payment.', 'error');
               this.closePaymentModal();
           }
       });
  }

  private showMessage(msg: string, type: string) {
      this.message = msg;
      this.messageType = type;
      setTimeout(() => this.message = '', 4000);
  }
}
