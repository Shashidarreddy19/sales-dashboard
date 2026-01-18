# Sales Dashboard

A modern, responsive sales dashboard built with Next.js 15, TypeScript, Tailwind CSS, and Recharts.

## Features

- **Multi-Year Data**: View sales data for 2022, 2023, and 2024.
- **Dynamic Charting**: Switch between Bar, Line, and Pie charts instantly.
- **Custom Filters**: Filter sales data by a custom dollar threshold.
- **API Simulation**: Fetches data from a Next.js API Route (`/api/sales`) to simulate real-world data fetching.
- **Atomic Design**: Components organized into Atoms, Molecules, and Organisms.

## Project Structure

```bash
src/
├── app/
│   ├── api/sales/      # API Route for data fetching
│   ├── dashboard/      # Main dashboard page
│   └── page.tsx        # Home redirect
├── components/
│   ├── atoms/          # Basic UI elements (Button, Input)
│   ├── molecules/      # Complex UI elements (FilterBar)
│   ├── organisms/      # Business logic components (AdvancedSalesChart)
│   └── templates/      # Layouts (DashboardLayout)
├── data/               # data source
└── types/              # TypeScript interfaces
``

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000).

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Visualization**: Recharts
- **Language**: TypeScript
