import React, { useState } from 'react';
import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';
import { ChartType } from '@/types';

interface FilterBarProps {
    year: number;
    onYearChange: (year: number) => void;
    chartType: ChartType;
    onChartTypeChange: (type: ChartType) => void;
    onApplyFilter: (val: number) => void;
    onReset: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
    year,
    onYearChange,
    chartType,
    onChartTypeChange,
    onApplyFilter,
    onReset
}) => {
    const [threshold, setThreshold] = useState<string | number>(0);

    const handleApply = () => {
        onApplyFilter(Number(threshold));
    };

    const handleReset = () => {
        setThreshold(0);
        onReset();
    };

    return (
        <div className="flex flex-col md:flex-row gap-4 items-center p-4 bg-white rounded-lg shadow-sm border border-gray-100 mb-6 flex-wrap">
            <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Year:</label>
                <select
                    value={year}
                    onChange={(e) => onYearChange(Number(e.target.value))}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                >
                    <option value={2024}>2024</option>
                    <option value={2023}>2023</option>
                    <option value={2022}>2022</option>
                </select>
            </div>

            <div className="flex items-center gap-2">
                <label className="text-sm font-medium text-gray-700">Min Sales:</label>
                <Input
                    type="number"
                    value={threshold}
                    onChange={(e) => {
                        const val = e.target.value;
                        setThreshold(val === '' ? '' : Number(val));
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleApply();
                        }
                    }}
                    placeholder="e.g. 1000"
                    className="w-32"
                />
                <Button
                    onClick={handleApply}
                    variant="primary"
                    disabled={Number(threshold) < 0}
                    className={Number(threshold) < 0 ? 'opacity-50 cursor-not-allowed' : ''}
                >
                    Filter
                </Button>
                <Button onClick={handleReset} variant="secondary">Reset</Button>
            </div>

            <div className="flex bg-gray-100 p-1 rounded-lg ml-auto">
                {(['bar', 'line', 'pie'] as ChartType[]).map((type) => (
                    <button
                        key={type}
                        onClick={() => onChartTypeChange(type)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${chartType === type
                            ? 'bg-white text-blue-600 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                    </button>
                ))}
            </div>
        </div>
    );
};
