import { ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown, DollarSign, CreditCard, Package, Users } from 'lucide-react'

const metrics = [
  {
    title: 'Revenue',
    value: '₹4,52,380',
    trend: '+12.5%',
    isPositive: true,
    period: 'This Month',
    icon: DollarSign,
    color: 'from-blue-500 to-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Expenses',
    value: '₹1,85,920',
    trend: '+5.2%',
    isPositive: false,
    period: 'This Month',
    icon: CreditCard,
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    title: 'Profit / Loss',
    value: '₹2,66,460',
    trend: '+18.7%',
    isPositive: true,
    period: 'This Month',
    icon: TrendingUp,
    color: 'from-green-500 to-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'Bank Balance',
    value: '₹8,90,500',
    trend: '+9.1%',
    isPositive: true,
    period: 'Current',
    icon: DollarSign,
    color: 'from-purple-500 to-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: 'Receivables',
    value: '₹5,23,450',
    trend: '+3.4%',
    isPositive: true,
    period: 'Outstanding',
    icon: Users,
    color: 'from-teal-500 to-teal-600',
    bgColor: 'bg-teal-50',
  },
  {
    title: 'Payables',
    value: '₹2,14,200',
    trend: '+2.8%',
    isPositive: false,
    period: 'Outstanding',
    icon: CreditCard,
    color: 'from-red-500 to-red-600',
    bgColor: 'bg-red-50',
  },
  {
    title: 'Inventory Value',
    value: '₹12,34,560',
    trend: '+7.9%',
    isPositive: true,
    period: 'Total',
    icon: Package,
    color: 'from-indigo-500 to-indigo-600',
    bgColor: 'bg-indigo-50',
  },
]

export function MetricsOverview() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Financial Overview</h2>
        <button className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">
          View Details →
        </button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
        {metrics.map((metric, index) => (
          <div
            key={metric.title}
            className="group bg-white rounded-2xl p-6 border border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600 mb-1 uppercase tracking-wide">
                  {metric.title}
                </p>
                <p className="text-2xl lg:text-3xl font-bold text-slate-900">
                  {metric.value}
                </p>
              </div>
              <div className={`w-12 h-12 rounded-xl ${metric.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <metric.icon className={`w-6 h-6 bg-linear-to-br ${metric.color} text-transparent bg-clip-text`} />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {metric.isPositive ? (
                  <ArrowUpRight className="w-4 h-4 text-green-600" />
                ) : (
                  <ArrowDownRight className="w-4 h-4 text-red-600" />
                )}
                <span
                  className={`text-sm font-semibold ${
                    metric.isPositive ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {metric.trend}
                </span>
              </div>
              <span className="text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded-full">
                {metric.period}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
