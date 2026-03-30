import { AlertCircle, CheckCircle } from 'lucide-react'

export function ComplianceSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* GST Reconciliation */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">GST Compliance</h3>

        <div className="space-y-4">
          {/* Sales Matching */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-slate-700">Sales Matched</p>
              <span className="text-sm font-bold text-teal-600">94%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-teal-600 h-2 rounded-full" style={{ width: '94%' }}></div>
            </div>
          </div>

          {/* Purchases Matching */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-slate-700">Purchases Matched</p>
              <span className="text-sm font-bold text-blue-600">87%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: '87%' }}></div>
            </div>
          </div>

          {/* Filing Status */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-blue-900">Q4 Filing Complete</p>
              <p className="text-xs text-blue-700 mt-0.5">Filed on Mar 15, 2024</p>
            </div>
          </div>

          {/* Mismatch Alerts */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-yellow-900">3 Mismatches Detected</p>
              <p className="text-xs text-yellow-700 mt-0.5">Review and reconcile</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bank Reconciliation */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Bank Reconciliation</h3>

        <div className="space-y-4">
          {/* Progress */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-slate-700">Reconciliation Progress</p>
              <span className="text-sm font-bold text-teal-600">78%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-teal-600 h-2 rounded-full" style={{ width: '78%' }}></div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-slate-50 rounded-lg p-3 text-center">
              <p className="text-xs text-slate-600 font-medium mb-1">Matched</p>
              <p className="text-xl font-bold text-teal-600">234</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 text-center">
              <p className="text-xs text-slate-600 font-medium mb-1">Unmatched</p>
              <p className="text-xl font-bold text-orange-600">65</p>
            </div>
            <div className="bg-slate-50 rounded-lg p-3 text-center">
              <p className="text-xs text-slate-600 font-medium mb-1">Pending</p>
              <p className="text-xl font-bold text-blue-600">12</p>
            </div>
          </div>

          {/* Connected Banks */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-green-900">3 Bank Accounts Connected</p>
              <p className="text-xs text-green-700 mt-0.5">Last synced 2 hours ago</p>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Status */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Inventory Overview</h3>

        <div className="space-y-4">
          <div className="bg-slate-50 rounded-lg p-4">
            <p className="text-sm text-slate-600 font-medium mb-1">Total Inventory Value</p>
            <p className="text-2xl font-bold text-slate-900">₹12,34,560</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-red-50 rounded-lg p-3">
              <p className="text-xs text-red-600 font-medium mb-1">Low Stock Items</p>
              <p className="text-lg font-bold text-red-700">23</p>
            </div>
            <div className="bg-teal-50 rounded-lg p-3">
              <p className="text-xs text-teal-600 font-medium mb-1">Out of Stock</p>
              <p className="text-lg font-bold text-teal-700">8</p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-blue-900">Recent Stock Movement</p>
              <p className="text-xs text-blue-700 mt-0.5">15 items received today</p>
            </div>
          </div>
        </div>
      </div>

      {/* Vendor Performance */}
      <div className="bg-white rounded-xl p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Metrics</h3>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <span className="text-sm font-medium text-slate-700">Active Customers</span>
            <span className="font-bold text-slate-900">1,247</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <span className="text-sm font-medium text-slate-700">Active Vendors</span>
            <span className="font-bold text-slate-900">356</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <span className="text-sm font-medium text-slate-700">Products in Stock</span>
            <span className="font-bold text-slate-900">892</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
            <span className="text-sm font-medium text-slate-700">Pending Invoices</span>
            <span className="font-bold text-red-600">34</span>
          </div>
        </div>
      </div>
    </div>
  )
}
