"use client"

import React from 'react'
import {
    IndianRupee,
    TrendingUp,
    CreditCard,
    Wallet
} from 'lucide-react'
import { StatsCard } from '../../components/StatsCard'
import { MonthlyEarningsChart } from './MonthlyEarningsChart'
import { EarningsBreakdownChart } from './EarningsBreakdownChart'
import { MentorshipEarningsTable } from './MentorshipEarningsTable'
import { MonthlyPaymentsTable } from './MonthlyPaymentsTable'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

export const OverviewTab = () => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header Filters for Overview - Moved inside tab content */}
            <div className="flex justify-end">
                <Select defaultValue="january">
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select Month" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="january">January 2025</SelectItem>
                        <SelectItem value="december">December 2024</SelectItem>
                        <SelectItem value="november">November 2024</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Total Earned"
                    value="₹4,80,000"
                    icon={Wallet}
                    trend="12%"
                    trendDirection="up"
                    delay={0.1}
                />
                <StatsCard
                    title="This Month"
                    value="₹62,500"
                    icon={IndianRupee}
                    trend="5%"
                    trendDirection="up"
                    delay={0.2}
                />
                <StatsCard
                    title="Course Earnings"
                    value="₹3,90,000"
                    icon={TrendingUp}
                    trend="8%"
                    trendDirection="up"
                    delay={0.3}
                />
                <StatsCard
                    title="Mentorship Earnings"
                    value="₹90,000"
                    icon={CreditCard}
                    trend="15%"
                    trendDirection="up"
                    delay={0.4}
                />
            </div>

            {/* Charts Section */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4">
                    <MonthlyEarningsChart />
                </div>
                <div className="col-span-3">
                    <EarningsBreakdownChart />
                </div>
            </div>

            {/* Tables Section */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4">
                    <MonthlyPaymentsTable />
                </div>
                <div className="col-span-3">
                    <MentorshipEarningsTable />
                </div>
            </div>
        </div>
    )
}
