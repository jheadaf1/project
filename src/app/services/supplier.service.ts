import { Injectable } from '@angular/core';
import { Supplier } from '../models/supplier';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {

  private suppliers: Supplier[] = [
    { id: 1, supplierName: 'ABC Corp', location: 'Manila', email: 'abc@mail.com', contactPerson: 'John', phone: '12345', productsSupplied: ['Rice'], image: 'https://i.pravatar.cc/150?img=1', rating: 5 },
    { id: 2, supplierName: 'XYZ Ltd', location: 'Baguio', email: 'xyz@mail.com', contactPerson: 'Anna', phone: '67890', productsSupplied: ['Coffee'], image: 'https://i.pravatar.cc/150?img=2', rating: 4 },
    { id: 3, supplierName: 'Food Inc', location: 'Cebu', email: 'food@mail.com', contactPerson: 'Mark', phone: '11111', productsSupplied: ['Snacks'], image: 'https://www.inquirer.net/wp-content/uploads/2024/11/Francis-Leo-Marcos.jpg', rating: 1 },
    { id: 4, supplierName: 'SupplyCo', location: 'Davao', email: 'supply@mail.com', contactPerson: 'Luke', phone: '22222', productsSupplied: ['Water'], image: 'https://i.pravatar.cc/150?img=4', rating: 4 },
    { id: 5, supplierName: 'FreshFarm', location: 'Laguna', email: 'fresh@mail.com', contactPerson: 'Mia', phone: '33333', productsSupplied: ['Vegetables'], image: 'https://i.pravatar.cc/150?img=5', rating: 5 },
    { id: 6, supplierName: 'TechGoods', location: 'Quezon City', email: 'tech@mail.com', contactPerson: 'Leo', phone: '44444', productsSupplied: ['Electronics'], image: 'https://i.pravatar.cc/150?img=6', rating: 4 },
    { id: 7, supplierName: 'BuildIt', location: 'Pampanga', email: 'build@mail.com', contactPerson: 'Jake', phone: '55555', productsSupplied: ['Cement'], image: 'https://i.pravatar.cc/150?img=7', rating: 3 },
    { id: 8, supplierName: 'MedSupply', location: 'Pasig', email: 'med@mail.com', contactPerson: 'Sara', phone: '66666', productsSupplied: ['Medicine'], image: 'https://i.pravatar.cc/150?img=8', rating: 5 },
    { id: 9, supplierName: 'ClothLine', location: 'Taguig', email: 'cloth@mail.com', contactPerson: 'Nina', phone: '77777', productsSupplied: ['Clothes'], image: 'https://i.pravatar.cc/150?img=9', rating: 4 },
    { id: 10, supplierName: 'OfficeHub', location: 'Makati', email: 'office@mail.com', contactPerson: 'Paul', phone: '88888', productsSupplied: ['Supplies'], image: 'https://i.pravatar.cc/150?img=10', rating: 5 }
  ];

  getSuppliers(): Supplier[] {
    return this.suppliers; // ✅ VERY IMPORTANT (NO slice)
  }

  getSupplierById(id: number): Supplier | undefined {
    return this.suppliers.find(s => s.id === id);
  }

  updateSupplier(updated: Supplier) {
    const index = this.suppliers.findIndex(s => s.id === updated.id);
    if (index !== -1) {
      this.suppliers[index] = updated;
    }
  }
}