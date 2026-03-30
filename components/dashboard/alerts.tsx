import { AlertTriangle, AlertCircle, Info } from 'lucide-react'

const alerts = [
  {
    id: 1,
    severity: 'critical',
    title: 'Critical: 5 Overdue Invoices',
    description: 'Total outstanding: ₹2,34,500. Immediate action required.',
    icon: AlertTriangle,
  },
  {
    id: 2,
    severity: 'warning',
    title: 'Warning: Low Stock on 23 Items',
    description: 'Consider placing new orders to maintain inventory levels.',
    icon: AlertCircle,
  },
  {
    id: 3,
    severity: 'warning',
    title: 'Attention: Bank Reconciliation Pending',
    description: '65 transactions waiting for reconciliation this month.',
    icon: AlertCircle,
  },
  {
    id: 4,
    severity: 'info',
    title: 'Info: GST Filing Due Next Week',
    description: 'Q4 GST compliance filing is due on April 20, 2024.',
    icon: Info,
  },
]

export function AlertsSection() {
  const severityConfig = {
    critical: 'bg-red-50 border-red-200 text-red-900',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-900',
    info: 'bg-blue-50 border-blue-200 text-blue-900',
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-slate-900 mb-4">Alerts & Notifications</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`rounded-xl p-4 border flex items-start gap-4 ${severityConfig[alert.severity]}`}
          >
            <alert.icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold text-sm mb-1">{alert.title}</h4>
              <p className="text-xs opacity-90">{alert.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
