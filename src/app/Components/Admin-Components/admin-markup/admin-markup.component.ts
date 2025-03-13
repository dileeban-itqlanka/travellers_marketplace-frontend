import {
  AfterViewInit,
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
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';
import {MatAccordion, MatExpansionModule} from '@angular/material/expansion';
import { ReactiveFormsModule } from '@angular/forms';

export interface Markup {
  id: number;
  name: string;
  type: 'Tax' | 'Total' | 'Base';
  percentOrRate: number;
  value: number;
  applyToDestination: {
    airlines: string[];
    destinations: string[];
  };
  applyFrom: string;
  applyTo: string;
  priceRangeFrom: number;
  priceRangeTo: number;
}
@Component({
  selector: 'app-admin-markup',
  standalone: true,
  imports: [MatFormFieldModule,MatAccordion, ReactiveFormsModule, MatExpansionModule,MatSelectModule,MatIconModule,MatButtonModule,MatDatepickerModule,MatInputModule,MatCheckboxModule,MatTableModule,MatPaginatorModule,MatSortModule,CommonModule],
  templateUrl: './admin-markup.component.html',
  styleUrl: './admin-markup.component.scss'
})
export class AdminMarkupComponent implements AfterViewInit {
  displayedColumns: string[] = [
    'id', 'name', 'type', 'percentOrRate', 'value',
    'applyToDestination', 'applyToAirline', 'applyFrom', 'applyTo',
    'priceRangeFrom', 'priceRangeTo', 'actions'
  ];

  dataSource = new MatTableDataSource<Markup>([]);
  filterForm: FormGroup;
  dataForm: FormGroup;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      airline: [''],
      destination: [''],
      minAmount: [''],
      maxAmount: [''],
      applyFrom: [''],
      applyTo: ['']
    });
    this.dataForm = this.fb.group({
      id: ['', Validators.required],
      name: ['', Validators.required],
      type: ['', Validators.required],
      percentOrRate: ['', Validators.required],
      value: ['', Validators.required],
      applyToDestination: ['', Validators.required],
      applyToAirline: ['', Validators.required],
      applyFrom: ['', Validators.required],
      applyTo: ['', Validators.required],
      priceRangeFrom: ['', Validators.required],
      priceRangeTo: ['', Validators.required]
    });

    this.dataSource.data = [
      {
        id: 1,
        name: 'VAT',
        type: 'Tax',
        percentOrRate: 5,
        value: 50,
        applyToDestination: {
          airlines: ['Emirates', ' Qatar Airways'],
          destinations: ['New York', 'London']
        },
        applyFrom: '2024-01-01',
        applyTo: '2024-12-31',
        priceRangeFrom: 100,
        priceRangeTo: 1000
      },
      {
        id: 2,
        name: 'Service Charge',
        type: 'Base',
        percentOrRate: 10,
        value: 20,
        applyToDestination: {
          airlines: ['Turkish Airlines'],
          destinations: ['Paris']
        },
        applyFrom: '2024-02-01',
        applyTo: '2024-11-30',
        priceRangeFrom: 50,
        priceRangeTo: 500
      }
    ];
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }


  resetFilters() {
    this.filterForm.reset();
    this.dataSource.filter = '';
  }
  onSubmit() {
    if (this.dataForm.valid) {
      // Push the form data to the dataSource (table)
      // Reset the form
      this.dataForm.reset();
    }
  }
}
