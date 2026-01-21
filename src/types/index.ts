export interface SalesRecord {
    month: string;
    sales: number;
    orderCount: number;
    year: number;
    [key: string]: any;
}

export type ChartType = 'bar' | 'line' | 'pie';

export interface RawSalesRecord {
    Order_ID: string;
    Order_Date: string;
    Customer_Name: string;
    City: string;
    State: string;
    Region: string;
    Country: string;
    Category: string;
    Sub_Category: string;
    Product_Name: string;
    Quantity: string; // CSV numbers often come as strings initially, or we can parse directly
    Unit_Price: string;
    Revenue: string;
    Profit: string;
}
