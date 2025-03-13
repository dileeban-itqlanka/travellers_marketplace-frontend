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
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';  // ✅ Import this
import { MatPaginatorModule } from '@angular/material/paginator';  // ✅ If using pagination
import { MatSortModule } from '@angular/material/sort';  // ✅ If sorting is enabled
import { MatInputModule } from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';
import {MatAccordion, MatExpansionModule} from '@angular/material/expansion';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';

export interface Promotion {
  promotion_id: number;
  promotion_name: string;
  start_date: string;
  end_date: string;
  discount_percentage: number;
  status: number;
  applyToDestination: { destinations: string };
  applyToAirline: { airlines: string };
  minval: number;
  maxval: number;
}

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
  status: boolean;
}

@Component({
  selector: 'app-admin-promotions',
  standalone: true,
  imports: [MatNativeDateModule,MatAccordion,MatExpansionModule,ReactiveFormsModule,MatFormFieldModule,MatIconModule,MatButtonModule,MatDatepickerModule,MatInputModule,MatCheckboxModule,MatTableModule,MatPaginatorModule,MatSortModule,CommonModule],
  templateUrl: './admin-promotions.component.html',
  styleUrl: './admin-promotions.component.scss'
})
export class AdminPromotionsComponent implements AfterViewInit {
  isFormDisabled: boolean = true;
  isAdd: boolean = true;
  displayedColumns: string[] = [
    'id',
    'name',
    'applyToDestination',
    'applyToAirline',
    'minVal',
    'maxVal',
    'startDate',
    'endDate',
    'percentage',
    'status',
    'actions',
  ];
  promotionForm: FormGroup;
  dataForm: FormGroup;

  dataSource = new MatTableDataSource<Promotion>([
    {
      promotion_id: 1,
      promotion_name: 'Summer Sale',
      start_date: '2025-06-01',
      end_date: '2025-06-30',
      discount_percentage: 50,
      status: 1,
      applyToDestination: { destinations: 'USA, UK, Canada' },
      applyToAirline: { airlines: 'Delta, Emirates' },
      minval: 100,
      maxval: 500,
    }
  ]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private fb: FormBuilder) {
    this.promotionForm = this.fb.group({
      promotion_id: [''],
      promotion_name: ['', Validators.required],
      start_date: ['', Validators.required],
      end_date: ['', Validators.required],
      discount_percentage: ['', Validators.required],
      status: [false],
    });
    this.dataForm = this.fb.group({
      id: ['', Validators.required],
      name: ['', Validators.required],
      applyToDestination: ['', Validators.required],
      applyToAirline: ['', Validators.required],
      minVal: ['', [Validators.required, Validators.min(0)]],
      maxVal: ['', [Validators.required, Validators.min(0)]],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      percentage: ['', [Validators.required, Validators.min(0), Validators.max(100)]],
    });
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

  showForm() {
    this.isAdd = false;
    this.isFormDisabled = false;
  }

  toggleFormEditable() {
    this.isAdd = true;
    this.isFormDisabled = true;
    this.promotionForm.reset();
  }
  onSubmit(): void {
    if (this.dataForm.valid) {
      console.log('Form Data:', this.dataForm.value);
    }
  }
}
