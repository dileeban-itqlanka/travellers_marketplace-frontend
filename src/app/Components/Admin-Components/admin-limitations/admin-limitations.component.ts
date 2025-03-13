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
import {MatAccordion, MatExpansionModule} from '@angular/material/expansion';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

export interface Limitation {
  id: number;
  limit_name: string;
  limit_type: string;
  airline: string;
  destination: string;
  from: string;
  to: string;
  minvalue: number;
  maxvalue: number;
}

@Component({
  selector: 'app-admin-limitations',
  standalone: true,
  imports: [MatFormFieldModule, ReactiveFormsModule, MatSelectModule, MatAccordion, MatExpansionModule,MatIconModule,MatButtonModule,MatDatepickerModule,MatInputModule,MatCheckboxModule,MatTableModule,MatPaginatorModule,MatSortModule,CommonModule],
  templateUrl: './admin-limitations.component.html',
  styleUrl: './admin-limitations.component.scss'
})
export class AdminLimitationsComponent {
  displayedColumns: string[] = [
    'id',
    'limit_name',
    'limit_type',
    'airline',
    'destination',
    'from',
    'to',
    'min-value',
    'max-value',
    'actions'
  ];  dataSource = new MatTableDataSource<Limitation>([]);
  filterForm: FormGroup;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  airlines = ['Emirates', 'Qatar Airways', 'Turkish Airlines', 'British Airways'];
  destinations = ['New York', 'London', 'Paris', 'Dubai'];
  dataForm: FormGroup;


  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      airline: [''],
      destination: [''],
      minAmount: [''],
      maxAmount: ['']
    });
    this.dataForm = this.fb.group({
      id: [''],
      limit_name: [''],
      limit_type: [''],
      airline: [''],
      destination: [''],
      from: [''],
      to: [''],
      min_value: [''],
      max_value: ['']
    });

    this.dataSource.data = [
      { id: 1, limit_name: 'Limit A', limit_type: 'Type 1', airline: 'Emirates', destination: 'New York', from: '2025-06-01', to: '2025-06-10', minvalue: 100, maxvalue: 500 },
      { id: 2, limit_name: 'Limit B', limit_type: 'Type 2', airline: 'Qatar Airways', destination: 'London', from: '2025-07-15', to: '2025-07-25', minvalue: 200, maxvalue: 800 },
      { id: 3, limit_name: 'Limit C', limit_type: 'Type 1', airline: 'Turkish Airlines', destination: 'Paris', from: '2025-08-05', to: '2025-08-15', minvalue: 150, maxvalue: 600 },
      { id: 4, limit_name: 'Limit D', limit_type: 'Type 3', airline: 'British Airways', destination: 'Dubai', from: '2025-09-01', to: '2025-09-10', minvalue: 50, maxvalue: 400 }
    ];
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilters() {
    let filterValues = this.filterForm.value;
    this.dataSource.filterPredicate = (data: Limitation, filter: string) => {
      let filters = JSON.parse(filter);
      return (
        (!filters.airline || data.airline === filters.airline) &&
        (!filters.destination || data.destination === filters.destination)
        // (!filters.minAmount || data.amount >= filters.minAmount) &&
        // (!filters.maxAmount || data.amount <= filters.maxAmount)
      );
    };

    this.dataSource.filter = JSON.stringify(filterValues);
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  onSubmit() {
    console.log('Form Data:', this.dataForm.value);
    alert('Data Submitted Successfully!');
    this.dataForm.reset();
  }

  resetFilters() {
    this.filterForm.reset();
    this.dataSource.filter = '';
  }
}
