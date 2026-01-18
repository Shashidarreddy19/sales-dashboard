
import { NextResponse } from 'next/server';
import { getSalesData } from '@/lib/csvParser';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const yearParam = searchParams.get('year');

    const year = yearParam ? parseInt(yearParam) : 2024; // Default to 2024 if not specified

    try {
        const data = await getSalesData(year);
        return NextResponse.json(data);
    } catch (error) {
        console.error('Error serving sales data:', error);
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
    }
}
