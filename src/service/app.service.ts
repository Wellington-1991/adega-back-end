import { Injectable } from '@nestjs/common';
import { DashboardStats, mockDashboardStats, mockProducts, mockSales, Product, Sale } from '../module/mock-data';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getProducts(): Product[] {
    return mockProducts;
  }

  getSales(): Sale[] {
    return mockSales;
  }

  getDashboardStats(): DashboardStats {
    return mockDashboardStats;
  }
}
