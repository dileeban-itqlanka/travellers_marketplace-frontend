import { UtilityService } from './../../../Services/Utility/utility.service';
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
import { UtilityServiceService } from '../../../Services/Admin-Services/UtilityService/utility-service.service';

export interface Markup {
  id: number;
  markup_Name: string;
  markup_Type: 'Tax' | 'Total' | 'Base';
  value: number;
  applies_To_Airline: string;
  applies_To_Destination: string;
  effective_From: string;
  effective_To: string;
  price_Range_From: number;
  price_Range_To: number;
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
    'id', 'markup_Name', 'markup_Type', 'value',
    'applies_To_Destination', 'applies_To_Airline', 'effective_From', 'effective_To',
    'price_Range_From', 'price_Range_To', 'actions'
  ];

  dataSource = new MatTableDataSource<Markup>([]);
  filterForm: FormGroup;
  dataForm: FormGroup;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private fb: FormBuilder, private utilityService:UtilityServiceService) {
    this.filterForm = this.fb.group({
      airline: [''],
      destination: [''],
      minAmount: [''],
      maxAmount: [''],
      applyFrom: [''],
      applyTo: ['']
    });
    this.dataForm = this.fb.group({
      markup_Name: ['', Validators.required],
      markup_Type: ['', Validators.required],
      value: ['', Validators.required],
      applies_To_Destination: ['', Validators.required],
      applies_To_Airline: ['', Validators.required],
      effective_From: ['', Validators.required],
      effective_To: ['', Validators.required],
      price_Range_From: ['', Validators.required],
      price_Range_To: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.fetchMarkups();
  }

  fetchMarkups(){
    this.utilityService.fetchMarkups().subscribe({
      next: (data) => {
        this.dataSource.data = data;
      },
      error: (err) => {
        console.error("Error fetching limits:", err);
      }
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


  resetFilters() {
    this.filterForm.reset();
    this.dataSource.filter = '';
  }

  onSubmit(): void {
    if (this.dataForm.valid) {
      this.utilityService.addMarkups(this.dataForm.value).subscribe({
        next: (response) => {
          alert('Booking Markup added successfully.');
          this.dataForm.reset();
        },
        error: (err: any) => {
          console.error('Error adding booking Markup:', err);
          alert('Failed to add booking Markup.');
        }
      });
    } else {
      alert('Please fill in all required fields.');
    }
  }

  DeleteLimit(id: number) {
    if (confirm("Are you sure you want to delete this Markup?")) {
      this.utilityService.deleteMarkups(id).subscribe({
        next: () => {
          alert("Markup deleted successfully.");
          this.fetchMarkups(); // Refresh the list after deletion
        },
        error: (err:any) => {
          console.error("Error deleting Markup:", err);
          alert("Failed to delete Markup.");
        }
      });
    }
  }
}
