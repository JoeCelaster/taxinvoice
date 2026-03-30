import {
  FileText,
  DollarSign,
  ShoppingCart,
  Wallet,
  TrendingUp,
  Users,
  Building2,
  Upload,
  BookOpen,
  Package,
} from 'lucide-react'

const actions = [
  { icon: FileText, label: 'Create Invoice', color: 'from-blue-500 to-blue-600', description: 'Generate new invoice' },
  { icon: DollarSign, label: 'Record Payment', color: 'from-green-500 to-green-600', description: 'Log customer payment' },
  { icon: ShoppingCart, label: 'Add Purchase', color: 'from-purple-500 to-purple-600', description: 'Record purchase order' },
  { icon: Wallet, label: 'Record Expense', color: 'from-orange-500 to-orange-600', description: 'Track business expenses' },
  { icon: TrendingUp, label: 'Add Income', color: 'from-emerald-500 to-emerald-600', description: 'Record income source' },
  { icon: Users, label: 'Add Customer', color: 'from-pink-500 to-pink-600', description: 'New customer entry' },
  { icon: Building2, label: 'Add Vendor', color: 'from-indigo-500 to-indigo-600', description: 'Vendor management' },
  { icon: Upload, label: 'Bank Statement', color: 'from-cyan-500 to-cyan-600', description: 'Upload statements' },
  { icon: BookOpen, label: 'Journal Entry', color: 'from-teal-500 to-teal-600', description: 'Accounting entries' },
  { icon: Package, label: 'Add Product', color: 'from-yellow-500 to-yellow-600', description: 'Product inventory' },
]

export function QuickActions() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Quick Actions</h2>
        <button className="text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors">
          Customize →
        </button>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-10 gap-3 lg:gap-4">
        {actions.map((action, index) => (
          <button
            key={action.label}
            className="group flex flex-col items-center gap-3 p-4 lg:p-5 bg-white rounded-2xl hover:shadow-lg transition-all duration-300 border border-slate-200 hover:border-slate-300 hover:-translate-y-1"
            style={{ animationDelay: `${index * 0.03}s` }}
          >
            <div className={`w-12 h-12 lg:w-14 lg:h-14 rounded-xl bg-linear-to-br ${action.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
              <action.icon className="w-6 h-6 lg:w-7 lg:h-7" />
            </div>
            <div className="text-center">
              <span className="text-xs font-semibold text-slate-700 leading-tight block">
                {action.label}
              </span>
              <span className="text-xs text-slate-500 mt-1 line-clamp-2 hidden lg:block">
                {action.description}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
