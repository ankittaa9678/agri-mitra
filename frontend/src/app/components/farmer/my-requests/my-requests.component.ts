import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';

@Component({
  selector: 'app-my-requests',
  templateUrl: './my-requests.component.html',
  styleUrls: ['./my-requests.component.css']
})
export class MyRequestsComponent implements OnInit {

  requests: any[] = [];

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.api.getFarmerProducts().subscribe(res => {
      // Sort by newest first (assuming higher ID is newer)
      this.requests = res.sort((a: any, b: any) => b.id - a.id);
    });
  }

}
