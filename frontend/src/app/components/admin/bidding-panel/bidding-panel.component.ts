import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-bidding-panel',
  templateUrl: './bidding-panel.component.html',
  styleUrls: ['./bidding-panel.component.css']
})
export class BiddingPanelComponent implements OnInit {

  approvedProducts: any[] = [];
  selectedProduct: any = null;
  productBids: any[] = [];

  message = '';
  messageType = '';
  
  showConfirmModal = false;
  bidToConfirm: any = null;

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.fetchApprovedProducts();
  }

  fetchApprovedProducts(): void {
    this.api.getApprovedProducts().subscribe({
      next: (data) => {
          this.approvedProducts = data;
      },
      error: (err) => console.error(err)
    });
  }

  selectProduct(product: any): void {
      this.selectedProduct = product;
      this.fetchBidsForProduct(product.id);
  }

  fetchBidsForProduct(productId: number): void {
      this.api.getBiddingPanel(productId).subscribe({
          next: (bids) => {
              // Sort bids by amount descending. Highest bid logic.
              this.productBids = bids.sort((a: any, b: any) => b.amount - a.amount);
          },
          error: (err) => console.error('Failed to fetch bids', err)
      });
  }

  openConfirmModal(bid: any): void {
      this.bidToConfirm = bid;
      this.showConfirmModal = true;
  }

  closeConfirmModal(): void {
      this.showConfirmModal = false;
      this.bidToConfirm = null;
  }

  executeSelectWinner(): void {
      if(!this.bidToConfirm) return;
      
      this.api.selectWinningBid(this.bidToConfirm.id).subscribe({
          next: () => {
              this.showMessage('Winner declared! Order is now processed for payment and delivery.', 'success');
              this.selectedProduct = null;
              this.closeConfirmModal();
              this.fetchApprovedProducts();
          },
          error: () => {
              this.showMessage('Failed to finalize winner.', 'error');
              this.closeConfirmModal();
          }
      });
  }

  private showMessage(msg: string, type: string) {
      this.message = msg;
      this.messageType = type;
      setTimeout(() => this.message = '', 5000);
  }
}
