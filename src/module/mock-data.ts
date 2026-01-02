export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    cost: number;
    stock: number;
    minStock: number;
    unit: string;
}

export interface SaleItem {
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export interface Sale {
    id: string;
    items: SaleItem[];
    total: number;
    profit: number;
    paymentMethod: string;
    createdAt: Date;
}

export interface TopProduct {
    name: string;
    revenue: number;
    profit: number;
}

export interface DashboardStats {
    todaySales: number;
    todayProfit: number;
    lowStockCount: number;
    topProducts: TopProduct[];
}

export const mockProducts: Product[] = [
    { id: "1", name: "Cerveja Brahma Lata 350ml", category: "Cervejas", price: 4.50, cost: 2.80, stock: 120, minStock: 24, unit: "un" }, 
    { id: "2", name: "Cerveja Heineken Long Neck", category: "Cervejas", price: 8.90, cost: 5.50, stock: 48, minStock: 12, unit: "un" }, 
    { id: "3", name: "Skol Litrão 1L", category: "Cervejas", price: 7.90, cost: 4.50, stock: 36, minStock: 12, unit: "un" }, 
    { id: "4", name: "Vodka Smirnoff 1L", category: "Destilados", price: 42.90, cost: 28.00, stock: 8, minStock: 4, unit: "un" }, 
    { id: "5", name: "Whisky Red Label 1L", category: "Destilados", price: 89.90, cost: 62.00, stock: 5, minStock: 3, unit: "un" }, 
    { id: "6", name: "Vinho Tinto Suave 750ml", category: "Vinhos", price: 18.90, cost: 11.00, stock: 15, minStock: 6, unit: "un" }, { id: "7", name: "Água Mineral 500ml", category: "Não Alcoólicos", price: 2.50, cost: 0.80, stock: 200, minStock: 48, unit: "un" }, { id: "8", name: "Refrigerante Coca-Cola 2L", category: "Não Alcoólicos", price: 9.90, cost: 6.50, stock: 3, minStock: 12, unit: "un" }, { id: "9", name: "Energético Red Bull 250ml", category: "Não Alcoólicos", price: 12.90, cost: 8.50, stock: 24, minStock: 12, unit: "un" }, { id: "10", name: "Gelo 5kg", category: "Outros", price: 8.00, cost: 3.00, stock: 20, minStock: 10, unit: "un" },];

export const mockSales: Sale[] = [{ id: "1", items: [{ productId: "1", productName: "Cerveja Brahma Lata 350ml", quantity: 6, unitPrice: 4.50, total: 27.00 }, { productId: "10", productName: "Gelo 5kg", quantity: 1, unitPrice: 8.00, total: 8.00 }], total: 35.00, profit: 15.20, paymentMethod: 'pix', createdAt: new Date() }, { id: "2", items: [{ productId: "2", productName: "Cerveja Heineken Long Neck", quantity: 12, unitPrice: 8.90, total: 106.80 }], total: 106.80, profit: 40.80, paymentMethod: 'card', createdAt: new Date() }, { id: "3", items: [{ productId: "4", productName: "Vodka Smirnoff 1L", quantity: 1, unitPrice: 42.90, total: 42.90 }, { productId: "7", productName: "Água Mineral 500ml", quantity: 4, unitPrice: 2.50, total: 10.00 }], total: 52.90, profit: 21.70, paymentMethod: 'cash', createdAt: new Date() }];

export const mockDashboardStats: DashboardStats = { todaySales: 1847.50, todayProfit: 623.40, lowStockCount: 2, topProducts: [{ name: "Cerveja Brahma Lata", revenue: 540.00, profit: 204.00 }, { name: "Heineken Long Neck", revenue: 320.40, profit: 122.40 }, { name: "Vodka Smirnoff", revenue: 214.50, profit: 74.50 }, { name: "Skol Litrão", revenue: 189.60, profit: 81.60 }, { name: "Gelo 5kg", revenue: 120.00, profit: 75.00 },] };