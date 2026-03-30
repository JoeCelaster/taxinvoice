'use client'

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const revenueData = [
  { month: 'Jan', revenue: 280000, expenses: 95000 },
  { month: 'Feb', revenue: 350000, expenses: 110000 },
  { month: 'Mar', revenue: 420000, expenses: 125000 },
  { month: 'Apr', revenue: 390000, expenses: 115000 },
  { month: 'May', revenue: 480000, expenses: 140000 },
  { month: 'Jun', revenue: 520000, expenses: 155000 },
]

const cashFlowData = [
  { month: 'Jan', inflow: 280000, outflow: 95000 },
  { month: 'Feb', inflow: 350000, outflow: 110000 },
  { month: 'Mar', inflow: 420000, outflow: 125000 },
  { month: 'Apr', inflow: 390000, outflow: 115000 },
  { month: 'May', inflow: 480000, outflow: 140000 },
  { month: 'Jun', inflow: 520000, outflow: 155000 },
]

export function Charts() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Revenue vs Expenses */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Revenue vs Expenses</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#0ea5e9"
              strokeWidth={3}
              dot={false}
              name="Revenue"
            />
            <Line
              type="monotone"
              dataKey="expenses"
              stroke="#f97316"
              strokeWidth={3}
              dot={false}
              name="Expenses"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Cash Flow */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Cash Flow</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={cashFlowData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              }}
            />
            <Area
              type="monotone"
              dataKey="inflow"
              stackId="1"
              fill="#10b981"
              stroke="#10b981"
              name="Inflow"
            />
            <Area
              type="monotone"
              dataKey="outflow"
              stackId="1"
              fill="#ef4444"
              stroke="#ef4444"
              name="Outflow"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
