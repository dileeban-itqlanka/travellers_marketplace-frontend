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
export interface Markup {
  id: number;
  name: string;
  type: 'Tax' | 'Total' | 'Base';
  percentOrRate: number;
  value: number;
  applyTo: {
    airlines: string[];
    destinations: string[];
    minValue: number;
    maxValue: number;
  };
}
@Component({
  selector: 'app-admin-markup',
  standalone: true,
  imports: [MatFormFieldModule,MatSelectModule,MatIconModule,MatButtonModule,MatDatepickerModule,MatInputModule,MatCheckboxModule,MatTableModule,MatPaginatorModule,MatSortModule,CommonModule],
  templateUrl: './admin-markup.component.html',
  styleUrl: './admin-markup.component.scss'
})
export class AdminMarkupComponent {
  displayedColumns: string[] = ['id', 'name', 'type', 'percentOrRate', 'value', 'applyTo', 'actions'];
  dataSource = new MatTableDataSource<Markup>([]);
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
      {
        id: 1,
        name: 'VAT',
        type: 'Tax',
        percentOrRate: 5,
        value: 50,
        applyTo: {
          airlines: ['Emirates', 'Qatar Airways'],
          destinations: ['New York', 'London'],
          minValue: 100,
          maxValue: 1000
        }
      },
      {
        id: 2,
        name: 'Service Charge',
        type: 'Base',
        percentOrRate: 10,
        value: 20,
        applyTo: {
          airlines: ['Turkish Airlines'],
          destinations: ['Paris'],
          minValue: 50,
          maxValue: 500
        }
      }
    ];
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilters() {
    let filterValues = this.filterForm.value;
    this.dataSource.filterPredicate = (data: Markup, filter: string) => {
      let filters = JSON.parse(filter);
      return (
        (!filters.airline || data.applyTo.airlines.includes(filters.airline)) &&
        (!filters.destination || data.applyTo.destinations.includes(filters.destination)) &&
        (!filters.minAmount || data.applyTo.minValue >= filters.minAmount) &&
        (!filters.maxAmount || data.applyTo.maxValue <= filters.maxAmount)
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
