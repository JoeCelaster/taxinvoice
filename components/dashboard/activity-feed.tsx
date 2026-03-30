import {
  FileText,
  DollarSign,
  Package,
  BookOpen,
  Users,
  Clock,
} from 'lucide-react'

const activities = [
  {
    id: 1,
    type: 'invoice',
    title: 'Invoice #INV-2024-045 created',
    subtitle: 'Acme Corporation',
    time: '2 hours ago',
    icon: FileText,
    color: 'text-blue-600 bg-blue-50',
  },
  {
    id: 2,
    type: 'payment',
    title: 'Payment received ₹45,000',
    subtitle: 'Tech Solutions Ltd',
    time: '4 hours ago',
    icon: DollarSign,
    color: 'text-green-600 bg-green-50',
  },
  {
    id: 3,
    type: 'stock',
    title: '125 units received',
    subtitle: 'Product SKU-1234',
    time: '6 hours ago',
    icon: Package,
    color: 'text-purple-600 bg-purple-50',
  },
  {
    id: 4,
    type: 'journal',
    title: 'Journal entry posted',
    subtitle: 'Monthly reconciliation',
    time: '1 day ago',
    icon: BookOpen,
    color: 'text-orange-600 bg-orange-50',
  },
  {
    id: 5,
    type: 'customer',
    title: 'New customer added',
    subtitle: 'Global Innovations Ltd',
    time: '2 days ago',
    icon: Users,
    color: 'text-teal-600 bg-teal-50',
  },
]

export function ActivityFeed() {
  return (
    <div className="bg-white rounded-xl p-6 border border-slate-200 h-fit">
      <h3 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h3>

      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${activity.color}`}>
              <activity.icon className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">{activity.title}</p>
              <p className="text-xs text-slate-600 truncate">{activity.subtitle}</p>
            </div>

            <div className="text-xs text-slate-500 flex-shrink-0">{activity.time}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
