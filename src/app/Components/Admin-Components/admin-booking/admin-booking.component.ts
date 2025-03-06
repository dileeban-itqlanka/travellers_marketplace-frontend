import {
  Component,
  ViewChild,
} from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';  // ✅ Import this
import { MatPaginatorModule } from '@angular/material/paginator';  // ✅ If using pagination
import { MatSortModule } from '@angular/material/sort';  // ✅ If sorting is enabled
import { MatInputModule } from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-admin-booking',
  standalone: true,
  imports: [MatFormFieldModule, MatSelectModule,MatIconModule,MatButtonModule,MatDatepickerModule,MatInputModule,MatCheckboxModule,MatTableModule,MatPaginatorModule,MatSortModule,CommonModule],
  templateUrl: './admin-booking.component.html',
  styleUrl: './admin-booking.component.scss'
})
export class AdminBookingComponent {
  filterForm: FormGroup;
  displayedColumns: string[] = ['id', 'tripType', 'origin', 'destination', 'passengers', 'pnr', 'amount'];
  dataSource = new MatTableDataSource<any>([]);

  origins = ['New York', 'Los Angeles', 'London', 'Dubai'];
  destinations = ['Paris', 'Tokyo', 'Sydney', 'Toronto'];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      origin: [''],
      destination: [''],
      tripType: ['']
    });
  }

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings() {
    const bookings = [
      { id: 'B001', tripType: 'one-way', origin: 'New York', destination: 'Paris', passengers: 2, pnr: 'PNR12345', amount: 450 },
      { id: 'B002', tripType: 'round-trip', origin: 'Los Angeles', destination: 'Tokyo', passengers: 1, pnr: 'PNR67890', amount: 950 },
      { id: 'B003', tripType: 'one-way', origin: 'London', destination: 'Sydney', passengers: 3, pnr: 'PNR11223', amount: 1200 },
      { id: 'B004', tripType: 'round-trip', origin: 'Dubai', destination: 'Toronto', passengers: 2, pnr: 'PNR44556', amount: 800 },
    ];

    this.dataSource.data = bookings;
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilters() {
    const filterValues = this.filterForm.value;
    this.dataSource.data = this.dataSource.data.filter(booking =>
      (!filterValues.origin || booking.origin === filterValues.origin) &&
      (!filterValues.destination || booking.destination === filterValues.destination) &&
      (!filterValues.tripType || booking.tripType === filterValues.tripType)
    );
  }

  resetFilters() {
    this.filterForm.reset();
    this.loadBookings();
  }
}
