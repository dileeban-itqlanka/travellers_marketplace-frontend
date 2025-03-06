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
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';  // ✅ Import this
import { MatPaginatorModule } from '@angular/material/paginator';  // ✅ If using pagination
import { MatSortModule } from '@angular/material/sort';  // ✅ If sorting is enabled
import { MatInputModule } from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';

export interface Customer {
  customer_id: number;
  customer_name: string;
  registration_date: string; // Can also be Date type
  contact: string; // Changed from "membership_end_date"
  customer_discount: number;
  status: number; // 1 = Active, 0 = Inactive
}

@Component({
  selector: 'app-admin-customers',
  standalone: true,
  imports: [MatFormFieldModule,MatIconModule,MatButtonModule,MatDatepickerModule,MatInputModule,MatCheckboxModule,MatTableModule,MatPaginatorModule,MatSortModule,CommonModule],
  templateUrl: './admin-customers.component.html',
  styleUrl: './admin-customers.component.scss'
})
export class AdminCustomersComponent {
  isFormDisabled: boolean = true;
  page: string = 'customer';
  isAdd: boolean = true;
  customerData: any[] = [];
  displayedColumns: string[] = [
    'id',
    'name',
    'registrationDate',
    'contact',
    'discount',
    'status',
    'actions',
  ];
  customerForm: FormGroup;
  showLoader: boolean = false;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private fb: FormBuilder,
  ) {
    this.customerForm = this.fb.group({
      customer_id: [''],
      customer_name: ['', Validators.required],
      registration_date: ['', Validators.required],
      contact: ['', Validators.required],
      customer_discount: ['', Validators.required],
      status: [false],
    });
  }

  dataSource = new MatTableDataSource<Customer>([
    {
      customer_id: 1,
      customer_name: 'John Doe',
      registration_date: '2025-06-01',
      contact: 'john.doe@example.com',
      customer_discount: 10,
      status: 1,
    },
    {
      customer_id: 2,
      customer_name: 'Jane Smith',
      registration_date: '2025-12-01',
      contact: 'jane.smith@example.com',
      customer_discount: 15,
      status: 1,
    },
    {
      customer_id: 3,
      customer_name: 'Alice Johnson',
      registration_date: '2025-11-25',
      contact: 'alice.johnson@example.com',
      customer_discount: 20,
      status: 1,
    },
    {
      customer_id: 4,
      customer_name: 'Bob Brown',
      registration_date: '2025-12-01',
      contact: 'bob.brown@example.com',
      customer_discount: 5,
      status: 0,
    },
  ]);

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


  onSubmit() {
    const formData = this.customerForm.value;
    this.isAdd = true;
    this.isFormDisabled = true;
    if (this.customerForm.get('promotion_id')?.value) {
      // this.updatePromotion();
    } else {
      // this.addPromotion();
    }
  }

  showForm() {
    this.isAdd = false;
    this.isFormDisabled = false;
  }

  toggleFormEditable() {
    this.isAdd = true;
    this.isFormDisabled = true;
    this.customerForm.reset();
  }


}
