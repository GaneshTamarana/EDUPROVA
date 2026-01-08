import React from 'react'
import { OverviewTab } from './components/OverviewTab'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PayoutAccountsSection } from './components/PayoutAccountsSection'
import { PayoutHistory } from './components/PayoutHistory'
import { InvoicesSection } from './components/InvoicesSection'

const PaymentsPage = () => {
    return (
        <div className="p-6 space-y-6 bg-background min-h-screen">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Payments & Earnings</h1>
                    <p className="text-muted-foreground">Track your income and manage payouts</p>
                </div>
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="bg-slate-100 p-1">
                    <TabsTrigger value="overview" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Earnings Overview</TabsTrigger>
                    <TabsTrigger value="settings" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Payout Settings</TabsTrigger>
                    <TabsTrigger value="history" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Payout History</TabsTrigger>
                    <TabsTrigger value="invoices" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Invoices</TabsTrigger>
                </TabsList>

                <TabsContent value="overview">
                    <OverviewTab />
                </TabsContent>

                <TabsContent value="settings">
                    <PayoutAccountsSection />
                </TabsContent>

                <TabsContent value="history">
                    <PayoutHistory />
                </TabsContent>

                <TabsContent value="invoices">
                    <InvoicesSection />
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default PaymentsPage