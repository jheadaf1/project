import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SupplierService } from '../../services/supplier.service';
import { Supplier } from '../../models/supplier';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-supplier-details',
  standalone: true, // ✅ REQUIRED
  imports: [CommonModule, FormsModule], // ✅ REQUIRED for ngModel
  templateUrl: './supplier-details.component.html'
})
export class SupplierDetailsComponent implements OnInit {

  supplier!: Supplier;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private supplierService: SupplierService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const data = this.supplierService.getSupplierById(id);
    if (data) {
      this.supplier = data;
    }
  }

  saveChanges() {
    this.supplierService.updateSupplier(this.supplier);
    alert('Saved!');
  }

  goBack() {
    this.router.navigate(['/suppliers']);
  }
}