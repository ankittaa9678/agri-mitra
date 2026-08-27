import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-vendor-tracking',
  templateUrl: './vendor-tracking.component.html',
  styleUrls: ['./vendor-tracking.component.css']
})
export class VendorTrackingComponent implements OnInit {

  trackingOrders: any[] = [];
  ratingData: { [key: number]: { stars: number, comment: string } } = {};
  message = '';
  messageType = '';

  showConfirmModal = false;
  orderToConfirm: any = null;

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.api.getMyOrders().subscribe({
        next: (orders) => {
            this.trackingOrders = orders.filter((o: any) => o.winningBid.status === 'WON');
            // Initialize rating models
            this.trackingOrders.forEach(o => this.ratingData[o.id] = { stars: 5, comment: '' });
        },
        error: (err) => {
            console.error('Failed to fetch vendor tracking orders', err);
        }
    });
  }

  payForOrder(orderId: number) {
      this.api.payForOrder(orderId).subscribe({
          next: () => {
              const idx = this.trackingOrders.findIndex(o => o.id === orderId);
              if(idx > -1) {
                  this.trackingOrders[idx].paymentStatus = 'VERIFYING';
                  this.showMessage('Payment initiated. Waiting for admin verification.', 'success');
              }
          },
          error: (err) => this.showMessage('Failed to complete payment.', 'error')
      });
  }

  openConfirmModal(order: any): void {
      this.orderToConfirm = order;
      this.showConfirmModal = true;
  }

  closeConfirmModal(): void {
      this.showConfirmModal = false;
      this.orderToConfirm = null;
  }

  executeConfirmDelivery(): void {
      if(!this.orderToConfirm) return;
      const orderId = this.orderToConfirm.id;
      
      this.api.confirmDelivery(orderId).subscribe({
          next: () => {
              const idx = this.trackingOrders.findIndex(o => o.id === orderId);
              if(idx > -1) {
                  this.trackingOrders[idx].deliveryStatus = 'COMPLETED';
                  this.showMessage('Delivery officially confirmed! Please rate the farmer to finish.', 'success');
              }
              this.closeConfirmModal();
          },
          error: (err) => {
              this.showMessage('Failed to complete delivery.', 'error');
              this.closeConfirmModal();
          }
      });
  }

  submitRating(orderId: number) {
      const rating = this.ratingData[orderId];
      if(!rating || rating.stars < 1 || rating.stars > 5) return;
      
      this.api.submitRating(orderId, rating.stars).subscribe({
          next: () => {
              const idx = this.trackingOrders.findIndex(o => o.id === orderId);
              if(idx > -1) {
                  this.trackingOrders[idx].isRated = true;
                  this.showMessage('Thank you! Your rating has been actively applied to the Farmer\'s profile.', 'success');
              }
          },
          error: (err) => this.showMessage('Failed to submit rating.', 'error')
      });
  }

  private showMessage(msg: string, type: string) {
      this.message = msg;
      this.messageType = type;
      setTimeout(() => this.message = '', 4000);
  }
}
