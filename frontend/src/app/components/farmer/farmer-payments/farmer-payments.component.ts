import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-farmer-payments',
  templateUrl: './farmer-payments.component.html',
  styleUrls: ['./farmer-payments.component.css']
})
export class FarmerPaymentsComponent implements OnInit {

  myOrders: any[] = [];
  totalReceived = 0;
  pendingAmount = 0;

  constructor(private api: ApiService, private authService: AuthService) { }

  ngOnInit(): void {
    this.api.getFarmerPayments().subscribe({
        next: (orders) => {
            this.myOrders = orders.sort((a: any, b: any) => b.id - a.id);
            
            this.totalReceived = 0;
            this.pendingAmount = 0;
            
            this.myOrders.forEach(o => {
                const finalAmount = o.finalAmountToFarmer || 0;
                if (o.paymentStatus === 'COMPLETED') {
                    this.totalReceived += finalAmount;
                } else {
                    this.pendingAmount += finalAmount;
                }
            });
        },
        error: (err) => console.error('Failed to fetch farmer payments', err)
    });
  }

}
