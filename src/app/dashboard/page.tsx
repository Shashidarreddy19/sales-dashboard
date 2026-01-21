'use client';

import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../../components/templates/DashboardLayout';
import { AdvancedSalesChart } from '../../components/organisms/AdvancedSalesChart';
import { FilterBar } from '../../components/molecules/FilterBar';
import { SalesRecord, ChartType } from '@/types';

export default function DashboardPage() {
    const [data, setData] = useState<SalesRecord[]>([]);
    const [year, setYear] = useState<number>(2024);
    const [chartType, setChartType] = useState<ChartType>('bar');
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            try {
                const res = await fetch(`/api/sales?year=${year}`);
                const result = await res.json();
                setData(result);
            } catch (error) {
                console.error('Failed to fetch sales data:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [year]);

    const [threshold, setThreshold] = useState<number>(0);

    // ... useEffect ...

    const handleApplyFilter = (val: number) => {
        setThreshold(val);
    };

    const handleReset = () => {
        setYear(2024);
        setThreshold(0);
        setChartType('bar');
    };

    const filteredData = data.filter(d => d.sales >= threshold);
    const totalSales = filteredData.reduce((acc, curr) => acc + curr.sales, 0);
    const maxSale = Math.max(...filteredData.map(d => d.sales), 0);
    const activeRecords = filteredData.reduce((acc, curr) => acc + curr.orderCount, 0);

    return (
        <DashboardLayout>
            <div className="mb-2">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-1">Sales performance analytics for {year}.</p>
            </div>

            {/* ... stats cards ... */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">Total Sales ({year})</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">${totalSales.toLocaleString()}</p>
                </div>
                <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">Peak Month Sales</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">${maxSale.toLocaleString()}</p>
                </div>
                <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-100">
                    <p className="text-sm font-medium text-gray-500">Active Records</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">{activeRecords.toLocaleString()}</p>
                </div>
            </div>

            <FilterBar
                year={year}
                onYearChange={setYear}
                chartType={chartType}
                onChartTypeChange={setChartType}
                onApplyFilter={handleApplyFilter}
                onReset={handleReset}
            />

            {loading ? (
                <div className="flex h-64 items-center justify-center bg-white rounded-xl border border-gray-100">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
            ) : (
                <AdvancedSalesChart
                    data={filteredData}
                    type={chartType}
                />
            )}

        </DashboardLayout>
    );
}
