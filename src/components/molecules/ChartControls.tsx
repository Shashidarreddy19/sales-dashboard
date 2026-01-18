import React from 'react';
import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';

export const ChartControls: React.FC = () => {
    return (
        <div className="flex gap-4 items-center p-4 bg-white rounded shadow-sm border border-gray-100">
            <Input placeholder="Filter by year..." className="max-w-xs" />
            <Button variant="primary">Apply</Button>
            <Button variant="secondary">Reset</Button>
        </div>
    );
};
