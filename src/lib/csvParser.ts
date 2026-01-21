
import fs from 'fs';
import path from 'path';
import { RawSalesRecord, SalesRecord } from '@/types';

export async function getSalesData(year: number): Promise<SalesRecord[]> {
    const filePath = path.join(process.cwd(), 'src', 'data', 'product_sales_dataset_final.csv');
    const fileContent = await fs.promises.readFile(filePath, 'utf-8');

    // Simple CSV parser - assuming standard format without complex escaping for this demo
    // For production, a library like 'csv-parse' is recommended, but we'll keep dependencies low
    const lines = fileContent.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim());

    // Map column indices
    const dateIdx = headers.indexOf('Order_Date');
    const revenueIdx = headers.indexOf('Revenue');

    if (dateIdx === -1 || revenueIdx === -1) {
        throw new Error('Invalid CSV format: Missing Order_Date or Revenue columns');
    }

    const monthlySales: { [key: string]: number } = {};
    const monthlyOrders: { [key: string]: number } = {};

    // Initialize all months to 0
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    months.forEach(m => {
        monthlySales[m] = 0;
        monthlyOrders[m] = 0;
    });

    // Skip header
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        // Handle basic comma separation (naive split - assumes no commas in values based on file inspection)
        // If data has commas, we'd need a regex or library. Visually inspected file seems okay or minimal risk for this scoped task.
        const values = line.split(',');

        if (values.length < headers.length) continue;

        const dateStr = values[dateIdx];
        const revenueStr = values[revenueIdx];

        // Parse Date (MM-DD-YY)
        const [month, day, yearShort] = dateStr.split('-');
        if (!month || !day || !yearShort) continue; // Skip invalid dates

        let fullYear = parseInt(yearShort, 10);
        // Assumption: 20xx
        fullYear += 2000;

        if (fullYear === year) {
            const revenue = parseFloat(revenueStr);
            if (!isNaN(revenue)) {
                // Get month name (0-indexed month from dateStr split)
                // month is '08', '12' etc.
                const monthIndex = parseInt(month, 10) - 1;
                if (monthIndex >= 0 && monthIndex < 12) {
                    const monthName = months[monthIndex];
                    monthlySales[monthName] += revenue;
                    monthlyOrders[monthName] += 1;
                }
            }
        }
    }

    return months.map(m => ({
        month: m,
        sales: monthlySales[m],
        orderCount: monthlyOrders[m],
        year: year
    }));
}
