'use client'

import { useState } from 'react'
import { DashboardHeader } from '@/components/dashboard/header'
import { Sidebar } from '@/components/dashboard/sidebar'
import { MetricsOverview } from '@/components/dashboard/metrics-overview'
import { QuickActions } from '@/components/dashboard/quick-actions'
import { Charts } from '@/components/dashboard/charts'
import { ActivityFeed } from '@/components/dashboard/activity-feed'
import { AlertsSection } from '@/components/dashboard/alerts'
import { Tables } from '@/components/dashboard/tables'

export default function Dashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <div className="flex h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 overflow-hidden">
            {/* Fixed Sidebar */}
            <div className="fixed left-0 top-0 h-full z-50 lg:z-40">
                <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
            </div>
            
            {/* Scrollable Main Content */}
            <div className="flex-1 flex flex-col lg:ml-64 overflow-hidden">
                {/* Fixed Header */}
                <div className="shrink-0">
                    <DashboardHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
                </div>
                
                {/* Scrollable Content Area */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-8">
                    <div className="max-w-[1600px] mx-auto space-y-6 lg:space-y-8 pb-8">
                        {/* Welcome Section */}
                        <div className="mb-6 lg:mb-8">
                            <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">
                                Welcome back! 👋
                            </h1>
                            <p className="text-slate-600 text-lg">
                                Here's what's happening with your business today
                            </p>
                        </div>

                        {/* Metrics Overview */}
                        <section className="animate-fade-in">
                            <MetricsOverview />
                        </section>
                        
                        {/* Quick Actions */}
                        <section className="animate-fade-in-delay-1">
                            <QuickActions />
                        </section>
                        
                        {/* Charts */}
                        <section className="animate-fade-in-delay-2">
                            <Charts />
                        </section>
                        
                        {/* Activity Feed and Alerts */}
                        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
                            <div className="xl:col-span-2">
                                <ActivityFeed />
                            </div>
                            <div>
                                <AlertsSection />
                            </div>
                        </div>
                        
                        {/* Recent Tables */}
                        <section className="animate-fade-in-delay-3">
                            <Tables />
                        </section>
                    </div>
                </main>
            </div>
        </div>
    )
}