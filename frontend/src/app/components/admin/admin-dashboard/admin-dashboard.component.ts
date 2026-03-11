import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {

  pendingProducts: any[] = [];
  message = '';
  messageType = '';

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.fetchPending();
  }

  fetchPending(): void {
    this.api.getPendingProducts().subscribe({
      next: (data) => this.pendingProducts = data,
      error: (err) => console.error('Failed to fetch pending products', err)
    });
  }

  approveProduct(id: number): void {
      this.api.approveProduct(id).subscribe({
          next: () => {
              this.showMessage('Product successfully approved and added to auction!', 'success');
              this.fetchPending();
          },
          error: () => this.showMessage('Failed to approve product.', 'error')
      });
  }

  rejectProduct(id: number): void {
      if(confirm('Are you sure you want to reject this product listing?')) {
          this.api.rejectProduct(id).subscribe({
              next: () => {
                  this.showMessage('Product was rejected.', 'error');
                  this.fetchPending();
              },
              error: () => this.showMessage('Failed to reject product.', 'error')
          });
      }
  }

  private showMessage(msg: string, type: string) {
      this.message = msg;
      this.messageType = type;
      setTimeout(() => this.message = '', 4000);
  }
}
