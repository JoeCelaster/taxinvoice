'use client'

import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Building2,
  Boxes,
  BookOpen,
  CreditCard,
  FileText,
  BarChart3,
  Settings,
  ChevronLeft,
  X,
} from 'lucide-react'
import { useState } from 'react'

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '#' },
  { icon: ShoppingCart, label: 'Sales', href: '#' },
  { icon: Package, label: 'Purchases', href: '#' },
  { icon: Users, label: 'Customers', href: '#' },
  { icon: Building2, label: 'Vendors', href: '#' },
  { icon: Boxes, label: 'Inventory', href: '#' },
  { icon: BookOpen, label: 'Accounting', href: '#' },
  { icon: CreditCard, label: 'Bank Reconciliation', href: '#' },
  { icon: FileText, label: 'GST Compliance', href: '#' },
  { icon: BarChart3, label: 'Reports', href: '#' },
  { icon: Settings, label: 'Settings', href: '#' },
]

export function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`w-64 h-full bg-white border-r border-slate-200 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold bg-linear-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
            TaxInvoice.in
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden p-1 hover:bg-slate-100 rounded transition"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 text-slate-700 hover:bg-slate-50 rounded-lg transition font-medium text-sm"
            >
              <item.icon className="w-5 h-5 text-slate-600" />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </aside>
    </>
  )
}
