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

export interface Promotion {
  promotion_id: number;
  description: string;
  promotion_name: string;
  start_date: string; // Can also be Date type
  end_date: string; // Can also be Date type
  discount_percentage: number;
  status: number; // 1 = Active, 0 = Inactive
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
  imports: [MatFormFieldModule,MatIconModule,MatButtonModule,MatDatepickerModule,MatInputModule,MatCheckboxModule,MatTableModule,MatPaginatorModule,MatSortModule,CommonModule],
  templateUrl: './admin-promotions.component.html',
  styleUrl: './admin-promotions.component.scss'
})
export class AdminPromotionsComponent {
 isFormDisabled: boolean = true;
  page: string = 'customer';
  isAdd: boolean = true;
  promotionData: any[] = [];
  displayedColumns: string[] = [
    'id',
    'description',
    'name',
    'startDate',
    'endDate',
    'percentage',
    'status',
    'actions',
  ];
  promotionForm: FormGroup;
  showLoader: boolean = false;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private fb: FormBuilder,
  ) {
    // this.promotionService.getPromotionData().subscribe((data: any[]) => {
    //   this.promotionData = data;
    //   this.dataSource = new MatTableDataSource(this.promotionData);
    //   this.dataSource.paginator = this.paginator;
    //   this.dataSource.sort = this.sort;
    // });

    this.promotionForm = this.fb.group({
      promotion_id: [''],
      description: ['', Validators.required],
      promotion_name: ['', Validators.required],
      start_date: ['', Validators.required],
      end_date: ['', Validators.required],
      discount_percentage: ['', Validators.required],
      status: [false],
    });
  }

  dataSource = new MatTableDataSource<Promotion>([
    {
      promotion_id: 1,
      description: 'Summer Sale 50% Off',
      promotion_name: 'Summer Sale',
      start_date: '2025-06-01',
      end_date: '2025-06-30',
      discount_percentage: 50,
      status: 1,
    },
    {
      promotion_id: 2,
      description: 'Winter Clearance 30% Off',
      promotion_name: 'Winter Clearance',
      start_date: '2025-12-01',
      end_date: '2025-12-31',
      discount_percentage: 30,
      status: 1,
    },
    {
      promotion_id: 3,
      description: 'Black Friday Special 70% Off',
      promotion_name: 'Black Friday',
      start_date: '2025-11-25',
      end_date: '2025-11-30',
      discount_percentage: 70,
      status: 1,
    },
    {
      promotion_id: 4,
      description: 'Cyber Monday Deal 40% Off',
      promotion_name: 'Cyber Monday',
      start_date: '2025-12-01',
      end_date: '2025-12-01',
      discount_percentage: 40,
      status: 1,
    },
    {
      promotion_id: 5,
      description: 'New Year Sale 20% Off',
      promotion_name: 'New Year Sale',
      start_date: '2026-01-01',
      end_date: '2026-01-15',
      discount_percentage: 20,
      status: 1,
    },
    {
      promotion_id: 6,
      description: 'Valentine’s Day Special 15% Off',
      promotion_name: 'Valentine’s Day',
      start_date: '2026-02-10',
      end_date: '2026-02-14',
      discount_percentage: 15,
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
    const formData = this.promotionForm.value;
    this.isAdd = true;
    this.isFormDisabled = true;
    if (this.promotionForm.get('promotion_id')?.value) {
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
    this.promotionForm.reset();
  }


}
