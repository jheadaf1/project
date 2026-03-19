export interface Supplier {
  id: number;
  supplierName: string;
  location: string;
  email: string;
  contactPerson: string;
  phone: string;
  productsSupplied: string[];

  image?: string;   // ✅ REQUIRED
  rating?: number;  // ✅ REQUIRED
}