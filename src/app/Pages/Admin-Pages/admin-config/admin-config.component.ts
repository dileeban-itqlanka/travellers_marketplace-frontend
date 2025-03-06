import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ReactiveFormsModule } from '@angular/forms';  // <-- Import this
import {MatButtonModule} from '@angular/material/button';
import { MatTableDataSource } from '@angular/material/table';
import {MatIconModule} from '@angular/material/icon';
import { CommonModule } from '@angular/common'; // ✅ Import this
import { MatTableModule } from '@angular/material/table';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';


interface ProfitConfig {
  profitType: string;
  profitValue: number;
  profitAppliedTo: string;
  status: string;
}

@Component({
  selector: 'app-admin-config',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    CommonModule,
    MatTableModule,
  ],
  templateUrl: './admin-config.component.html',
  styleUrl: './admin-config.component.scss'
})
export class AdminConfigComponent {
  configForm: FormGroup;
  configFormdiscount: FormGroup;
  dataSource = new MatTableDataSource<ProfitConfig>([]);
  displayedColumns: string[] = ['profitType', 'profitValue', 'profitAppliedTo', 'status', 'actions'];

  constructor(private fb: FormBuilder) {
    this.configForm = this.fb.group({
      profitType: ['percentage', Validators.required],
      profitValue: [null, [Validators.required, Validators.min(0)]],
      profitAppliedTo: ['base_price', Validators.required],
      status: ['0', Validators.required],
    });
    this.configFormdiscount = this.fb.group({
      discountType: ['percentage', Validators.required],
      discountValue: [null, [Validators.required, Validators.min(0)]],
      discountAppliedTo: ['base_price', Validators.required],
      status: ['0', Validators.required],
    })
  }

  submitConfigProfit() {
    if (this.configForm.valid) {
      const newConfig = this.configForm.value;
      this.dataSource.data = [...this.dataSource.data, newConfig];
      this.configForm.reset({ profitType: 'percentage', profitAppliedTo: 'base_price', status: '0' });
    }
  }

  submitConfigDiscount() {
    if (this.configForm.valid) {
      const newConfig = this.configForm.value;
      this.dataSource.data = [...this.dataSource.data, newConfig];
      this.configForm.reset({ profitType: 'percentage', profitAppliedTo: 'base_price', status: '0' });
    }
  }

  deleteRow(index: number) {
    const data = this.dataSource.data;
    data.splice(index, 1);
    this.dataSource.data = [...data];
  }

}
