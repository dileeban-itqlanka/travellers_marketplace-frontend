import { Component, OnInit } from '@angular/core';
import { MatTableModule } from '@angular/material/table'; // Import the MatTableModule
import { MatButtonModule } from '@angular/material/button'; // Optional: For buttons
import { MatIconModule } from '@angular/material/icon'; // Optional: For icons
import { AdminSidebarComponent } from '../../../Components/Admin-Components/admin-sidebar/admin-sidebar.component';
import { AdminCustomersComponent } from '../../../Components/Admin-Components/admin-customers/admin-customers.component';
import { AdminHomeComponent } from '../../../Components/Admin-Components/admin-home/admin-home.component';
import { AdminPromotionsComponent } from '../../../Components/Admin-Components/admin-promotions/admin-promotions.component';
import { AdminCashoutComponent } from '../../../Components/Admin-Components/admin-cashout/admin-cashout.component';
import { AdminLimitationsComponent } from '../../../Components/Admin-Components/admin-limitations/admin-limitations.component';
import { AdminMarkupComponent } from '../../../Components/Admin-Components/admin-markup/admin-markup.component';
import { AdminProfileComponent } from '../../../Components/Admin-Components/admin-profile/admin-profile.component';
import { AdminBookingComponent } from '../../../Components/Admin-Components/admin-booking/admin-booking.component';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { AdminCmsComponent } from '../../../Components/Admin-Components/admin-cms/admin-cms.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [MatTableModule, AdminProfileComponent,AdminCmsComponent, AdminBookingComponent, AdminMarkupComponent, MatButtonModule , AdminLimitationsComponent, AdminCashoutComponent, MatIconModule, AdminSidebarComponent,AdminCustomersComponent,CommonModule,AdminPromotionsComponent,AdminHomeComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {
  selectedItem: number = 0;
  constructor(private cdr: ChangeDetectorRef) {}

  onSidebarItemSelected(index: number) {
    console.log('Sidebar item selected:', index);
    this.selectedItem = index;
    this.cdr.detectChanges();  // Manually trigger change detection
  }
}
