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
                    description="Lifetime earnings"
                    className=""
                />
                <StatsCard
                    title="This Month"
                    value="₹62,500"
                    icon={IndianRupee}
                    description="Current month earnings"
                    className=""
                />
                <StatsCard
                    title="Course Earnings"
                    value="₹3,90,000"
                    icon={TrendingUp}
                    description="From course sales"
                    className=""
                />
                <StatsCard
                    title="Mentorship Earnings"
                    value="₹90,000"
                    icon={CreditCard}
                    description="From 1:1 sessions"
                    className=""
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
