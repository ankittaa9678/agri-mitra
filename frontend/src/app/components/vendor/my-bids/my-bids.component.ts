import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-my-bids',
  templateUrl: './my-bids.component.html',
  styleUrls: ['./my-bids.component.css']
})
export class MyBidsComponent implements OnInit {

  myBids: any[] = [];

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.api.getVendorBids().subscribe({
        next: (bids) => {
            // Sort to show pending first, then sort by amount
            this.myBids = bids.sort((a: any, b: any) => {
                 if (a.status === 'PENDING' && b.status !== 'PENDING') return -1;
                 if (a.status !== 'PENDING' && b.status === 'PENDING') return 1;
                 return b.amount - a.amount;
            });
        },
        error: (err) => console.error('Failed to load bids', err)
    });
  }

}
