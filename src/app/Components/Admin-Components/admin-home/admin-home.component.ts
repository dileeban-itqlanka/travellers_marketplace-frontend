import { Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table'; // Import the MatTableModule
import { MatButtonModule } from '@angular/material/button'; // Optional: For buttons
import { MatIconModule } from '@angular/material/icon'; // Optional: For icons
// import { Chart } from 'chart.js/auto'; // Import from 'chart.js/auto' to avoid common configuration issues
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-home',
  standalone: true,
  imports: [MatTableModule,MatButtonModule,MatIconModule,CommonModule],
  templateUrl: './admin-home.component.html',
  styleUrl: './admin-home.component.scss'
})
export class AdminHomeComponent implements OnInit{
  frequentFlightsData = [30, 45, 25];
  siteActivityData = [60, 20, 40];
  bookingActivityData = [15, 55, 30];
  labels = ['Jan', 'Feb', 'Mar'];
  // Table data

 ngOnInit(): void {
    // this.renderChart('frequentFlightsChart', this.frequentFlightsData, 'Frequent Flights');
    // this.renderChart('siteActivityChart', this.siteActivityData, 'Site Activity');
    // this.renderChart('bookingActivityChart', this.bookingActivityData, 'Booking Activity');
  }

  // renderChart(canvasId: string, data: number[], label: string): void {
  //   const ctx = (document.getElementById(canvasId) as HTMLCanvasElement).getContext('2d');
  //   new Chart(ctx!, {
  //     type: 'bar',
  //     data: {
  //       labels: this.labels,
  //       datasets: [
  //         {
  //           label,
  //           data,
  //           backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
  //           borderWidth: 1,
  //         },
  //       ],
  //     },
  //     options: {
  //       responsive: true,
  //       maintainAspectRatio: false,
  //     },
  //   });
  // }
}
