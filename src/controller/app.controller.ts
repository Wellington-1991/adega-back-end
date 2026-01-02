import { Controller, Get } from '@nestjs/common';
import type { DashboardStats, Product, Sale } from 'src/module/mock-data';
import { AppService } from 'src/service/app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('products')
  getProducts(): Product[] {
    return this.appService.getProducts();
  }

  @Get('sales')
  getSales(): Sale[] {
    return this.appService.getSales();
  }

  @Get('dashboard')
  getDashboardStats(): DashboardStats {
    return this.appService.getDashboardStats();
  }
}
