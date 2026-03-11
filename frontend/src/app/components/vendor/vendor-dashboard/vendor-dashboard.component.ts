import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-vendor-dashboard',
  templateUrl: './vendor-dashboard.component.html',
  styleUrls: ['./vendor-dashboard.component.css']
})
export class VendorDashboardComponent implements OnInit {

  liveAuctionsCount = 0;
  activeBidsCount = 0;
  ordersWonCount = 0;

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    // In real app, fetch statistics from backend
    this.api.getAvailableProducts().subscribe(data => this.liveAuctionsCount = data?.length || 0);
    this.api.getVendorBids().subscribe(data => {
        if(data) {
            this.activeBidsCount = data.filter((b: any) => b.status === 'PENDING').length;
            this.ordersWonCount = data.filter((b: any) => b.status === 'WON').length;
        }
    });
  }
}
