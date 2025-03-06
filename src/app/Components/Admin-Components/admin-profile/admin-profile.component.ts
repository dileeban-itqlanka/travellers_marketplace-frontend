import {
  Component,
  OnInit,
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
import { ReactiveFormsModule } from '@angular/forms';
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
  selector: 'app-admin-profile',
  standalone: true,
  imports: [MatInputModule,CommonModule, ReactiveFormsModule, MatButtonModule,MatCheckboxModule,MatFormFieldModule,MatDatepickerModule],
  templateUrl: './admin-profile.component.html',
  styleUrl: './admin-profile.component.scss'
})
export class AdminProfileComponent implements OnInit {
  isFormDisabled = true;
  form: FormGroup;
  companyData: any[] = [];
  page: string = 'Company Profile';
  showLoader: boolean = false;

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      company_id: [''],
      companyName: ['', Validators.required],
      regNo: ['', Validators.required],
      regDate: ['', Validators.required],
      noofstores: ['', Validators.required],
      address1: ['', Validators.required],
      address2: [''],
      city: ['', Validators.required],
      district: ['', Validators.required],
      postalcode: ['', Validators.required],
      country: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
    });
  }

  ngOnInit(): void {

    this.companyData = [
      {
        company_id: 'C001',
        companyName: 'Tech Innovations Ltd.',
        regNo: 'TI-2025-001',
        regDate: '2025-03-05',
        noofstores: 5,
        address1: '123 Innovation Street',
        address2: 'Suite 10',
        city: 'San Francisco',
        district: 'Bay Area',
        postalcode: '94103',
        country: 'USA',
        email: 'info@techinnovations.com',
        phone: '+1 415-123-4567',
      }
    ];

    this.populateFormWithData();  // ✅ Ensure this is called

    if (this.isFormDisabled) {
      this.form.disable();
    } else {
      this.form.enable();
    }

    this.form.patchValue(this.companyData);
  }

  toggleFormEditable() {
    this.isFormDisabled = !this.isFormDisabled;
    if (this.isFormDisabled) {
      this.form.disable();
    } else {
      this.form.enable();
    }
  }

  onSubmit() {
    this.toggleFormEditable();
    const formData = this.form.value;
  }

  populateFormWithData() {
    if (this.companyData.length > 0) {
      const currentCompany = this.companyData[0];

      this.form.patchValue({
        company_id: currentCompany.company_id || '',
        companyName: currentCompany.companyName || '',
        regNo: currentCompany.regNo || '',
        regDate: currentCompany.regDate || '',
        noofstores: currentCompany.noofstores || '',
        address1: currentCompany.address1 || '',
        address2: currentCompany.address2 || '',
        city: currentCompany.city || '',
        district: currentCompany.district || '',
        postalcode: currentCompany.postalcode || '',
        country: currentCompany.country || '',
        email: currentCompany.email || '',
        phone: currentCompany.phone || '',
      });
    }
  }
}
