import {
  Component,
  ViewChild,
} from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';

import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatPaginator } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';  // ✅ Import this
import { MatPaginatorModule } from '@angular/material/paginator';  // ✅ If using pagination
import { MatSortModule } from '@angular/material/sort';  // ✅ If sorting is enabled
import { MatInputModule } from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';

export interface Cashout {
  id: number;
  amount: number;
  date: string;
  discountApplied: boolean;
  airline: string;
  destination: string;
}


@Component({
  selector: 'app-admin-limitations',
  standalone: true,
  imports: [MatFormFieldModule,MatSelectModule,MatIconModule,MatButtonModule,MatDatepickerModule,MatInputModule,MatCheckboxModule,MatTableModule,MatPaginatorModule,MatSortModule,CommonModule],
  templateUrl: './admin-limitations.component.html',
  styleUrl: './admin-limitations.component.scss'
})
export class AdminLimitationsComponent {
  displayedColumns: string[] = ['id', 'amount', 'date', 'discountApplied', 'airline', 'destination', 'actions'];
  dataSource = new MatTableDataSource<Cashout>([]);
  filterForm: FormGroup;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  airlines = ['Emirates', 'Qatar Airways', 'Turkish Airlines', 'British Airways'];
  destinations = ['New York', 'London', 'Paris', 'Dubai'];

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      airline: [''],
      destination: [''],
      minAmount: [''],
      maxAmount: ['']
    });

    this.dataSource.data = [
      { id: 1,  amount: 500, date: '2025-06-01', discountApplied: true, airline: 'Emirates', destination: 'New York' },
      { id: 2,  amount: 300, date: '2025-12-01', discountApplied: false, airline: 'Qatar Airways', destination: 'London' },
      { id: 3,  amount: 700, date: '2025-11-25', discountApplied: true, airline: 'Turkish Airlines', destination: 'Paris' },
      { id: 4,  amount: 200, date: '2025-12-01', discountApplied: false, airline: 'British Airways', destination: 'Dubai' }
    ];
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilters() {
    let filterValues = this.filterForm.value;
    this.dataSource.filterPredicate = (data: Cashout, filter: string) => {
      let filters = JSON.parse(filter);
      return (
        (!filters.airline || data.airline === filters.airline) &&
        (!filters.destination || data.destination === filters.destination) &&
        (!filters.minAmount || data.amount >= filters.minAmount) &&
        (!filters.maxAmount || data.amount <= filters.maxAmount)
      );
    };

    this.dataSource.filter = JSON.stringify(filterValues);
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  resetFilters() {
    this.filterForm.reset();
    this.dataSource.filter = '';
  }
}
