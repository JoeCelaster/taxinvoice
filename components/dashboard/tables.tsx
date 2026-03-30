import { AlertCircle, CheckCircle } from 'lucide-react'

const receivables = [
  { id: 1, customer: 'Acme Corporation', amount: '₹45,000', dueDate: '2024-04-15', status: 'Overdue' },
  { id: 2, customer: 'Tech Solutions Ltd', amount: '₹67,500', dueDate: '2024-04-20', status: 'Due Soon' },
  { id: 3, customer: 'Global Industries', amount: '₹32,250', dueDate: '2024-05-10', status: 'Pending' },
  { id: 4, customer: 'Prime Ventures', amount: '₹28,900', dueDate: '2024-05-25', status: 'Pending' },
  { id: 5, customer: 'NextGen Systems', amount: '₹54,200', dueDate: '2024-03-30', status: 'Overdue' },
]

const payables = [
  { id: 1, vendor: 'Supply Chain Co', amount: '₹28,500', dueDate: '2024-04-10', status: 'Due Soon' },
  { id: 2, vendor: 'Manufacturer Inc', amount: '₹42,750', dueDate: '2024-04-25', status: 'Pending' },
  { id: 3, vendor: 'Logistics Partners', amount: '₹15,600', dueDate: '2024-05-05', status: 'Pending' },
  { id: 4, vendor: 'Raw Materials Ltd', amount: '₹38,200', dueDate: '2024-04-18', status: 'Due Soon' },
  { id: 5, vendor: 'Equipment Suppliers', amount: '₹22,400', dueDate: '2024-03-28', status: 'Overdue' },
]

function StatusBadge({ status }: { status: string }) {
  const statusConfig = {
    Overdue: 'bg-red-50 text-red-700 border-red-200',
    'Due Soon': 'bg-yellow-50 text-yellow-700 border-yellow-200',
    Pending: 'bg-blue-50 text-blue-700 border-blue-200',
    Paid: 'bg-green-50 text-green-700 border-green-200',
  }
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusConfig[status as keyof typeof statusConfig]}`}>
      {status}
    </span>
  )
}

export function Tables() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Receivables */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Receivables</h3>
          <p className="text-sm text-slate-600 mt-1">Pending customer payments</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {receivables.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                  <td className="px-6 py-4 text-sm text-slate-900 font-medium">{item.customer}</td>
                  <td className="px-6 py-4 text-sm text-slate-900 font-semibold">{item.amount}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{item.dueDate}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payables */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Payables</h3>
          <p className="text-sm text-slate-600 mt-1">Bills due to vendors</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700">Vendor</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700">Due Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {payables.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition">
                  <td className="px-6 py-4 text-sm text-slate-900 font-medium">{item.vendor}</td>
                  <td className="px-6 py-4 text-sm text-slate-900 font-semibold">{item.amount}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{item.dueDate}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
